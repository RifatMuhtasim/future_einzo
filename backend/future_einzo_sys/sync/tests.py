import uuid
from datetime import timedelta

from django.utils import timezone
from rest_framework.authtoken.models import Token
from rest_framework.test import APITestCase

from accounts.models import School, User
from students.models import Student


class SyncPushPullTests(APITestCase):
    def setUp(self):
        self.school = School.objects.create(name="Test School")
        self.teacher = User.objects.create_user(username="teacher1", password="pass1234")
        self.token = Token.objects.create(user=self.teacher)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.token.key}")

    def test_push_create_update_soft_delete_round_trip(self):
        student_id = str(uuid.uuid4())
        t0 = timezone.now()

        # 1. Create via push.
        create_payload = {
            "changes": [
                {
                    "model": "Student",
                    "data": {
                        "id": student_id,
                        "full_name": "Ada Lovelace",
                        "school": self.school.pk,
                        "updated_at": t0.isoformat(),
                    },
                }
            ]
        }
        response = self.client.post("/sync/push", create_payload, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "accepted")

        student = Student.objects.get(pk=student_id)
        self.assertEqual(student.full_name, "Ada Lovelace")
        self.assertFalse(student.is_deleted)

        # 2. Pull everything since before creation picks it up.
        pull_response = self.client.get("/sync/pull", {"since": t0.isoformat()})
        self.assertEqual(pull_response.status_code, 200)
        pulled_ids = [record["id"] for record in pull_response.data["changes"]["Student"]]
        self.assertIn(student_id, pulled_ids)

        # 3. Update via push with a later updated_at.
        t1 = timezone.now() + timedelta(seconds=5)
        update_payload = {
            "changes": [
                {
                    "model": "Student",
                    "data": {
                        "id": student_id,
                        "full_name": "Ada Lovelace-Byron",
                        "school": self.school.pk,
                        "updated_at": t1.isoformat(),
                    },
                }
            ]
        }
        response = self.client.post("/sync/push", update_payload, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "accepted")
        student.refresh_from_db()
        self.assertEqual(student.full_name, "Ada Lovelace-Byron")
        after_update = student.updated_at

        # 4. A stale update (older updated_at) is rejected as a conflict.
        stale_payload = {
            "changes": [
                {
                    "model": "Student",
                    "data": {
                        "id": student_id,
                        "full_name": "Should Not Apply",
                        "school": self.school.pk,
                        "updated_at": t0.isoformat(),
                    },
                }
            ]
        }
        response = self.client.post("/sync/push", stale_payload, format="json")
        self.assertEqual(response.data["results"][0]["status"], "conflict_skipped")
        student.refresh_from_db()
        self.assertEqual(student.full_name, "Ada Lovelace-Byron")

        # 5. Soft-delete via push.
        t2 = timezone.now() + timedelta(seconds=10)
        delete_payload = {
            "changes": [
                {
                    "model": "Student",
                    "data": {
                        "id": student_id,
                        "full_name": "Ada Lovelace-Byron",
                        "school": self.school.pk,
                        "is_deleted": True,
                        "updated_at": t2.isoformat(),
                    },
                }
            ]
        }
        response = self.client.post("/sync/push", delete_payload, format="json")
        self.assertEqual(response.data["results"][0]["status"], "accepted")
        student.refresh_from_db()
        self.assertTrue(student.is_deleted)

        # 6. Pulling since after the update but before the delete still
        # surfaces the soft-deleted record so clients can remove it locally.
        pull_response = self.client.get("/sync/pull", {"since": after_update.isoformat()})
        pulled = {
            record["id"]: record for record in pull_response.data["changes"]["Student"]
        }
        self.assertIn(student_id, pulled)
        self.assertTrue(pulled[student_id]["is_deleted"])

    def test_push_requires_authentication(self):
        self.client.credentials()
        response = self.client.post("/sync/push", {"changes": []}, format="json")
        self.assertEqual(response.status_code, 401)


class SyncRobustnessTests(APITestCase):
    """Clients sync from devices with their own clocks, partial batches and
    half-finished records, so malformed input must not take the endpoint down."""

    def setUp(self):
        self.school = School.objects.create(name="Robustness School")
        self.teacher = User.objects.create_user(username="teacher2", password="pass1234")
        self.token = Token.objects.create(user=self.teacher)
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {self.token.key}")

    def _push(self, changes):
        return self.client.post("/sync/push", {"changes": changes}, format="json")

    def test_naive_timestamp_is_treated_as_utc(self):
        student = Student.objects.create(full_name="Existing", school=self.school)
        response = self._push([
            {
                "model": "Student",
                "data": {
                    "id": str(student.pk),
                    "full_name": "Naive Update",
                    "school": self.school.pk,
                    "updated_at": "2030-01-01T10:00:00",  # no timezone offset
                },
            }
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "accepted")

    def test_unparseable_timestamp_is_ignored_rather_than_fatal(self):
        response = self._push([
            {
                "model": "Student",
                "data": {
                    "id": str(uuid.uuid4()),
                    "full_name": "Garbage Timestamp",
                    "school": self.school.pk,
                    "updated_at": "not-a-timestamp",
                },
            }
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "accepted")

    def test_one_invalid_record_does_not_discard_the_batch(self):
        good_id = str(uuid.uuid4())
        response = self._push([
            {"model": "Student", "data": {"id": str(uuid.uuid4()), "school": 999999}},
            {
                "model": "Student",
                "data": {
                    "id": good_id,
                    "full_name": "Good Record",
                    "school": self.school.pk,
                    "updated_at": timezone.now().isoformat(),
                },
            },
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "rejected")
        self.assertEqual(response.data["results"][1]["status"], "accepted")
        self.assertTrue(Student.objects.filter(pk=good_id).exists())

    def test_create_missing_required_field_is_rejected(self):
        """A create must not slip through `partial=True` and store a blank."""
        new_id = str(uuid.uuid4())
        response = self._push([
            {
                "model": "Student",
                "data": {
                    "id": new_id,
                    "fullName": "Wrong Casing",  # backend expects full_name
                    "school": self.school.pk,
                    "updated_at": timezone.now().isoformat(),
                },
            }
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "rejected")
        self.assertFalse(Student.objects.filter(pk=new_id).exists())

    def test_record_whose_foreign_key_has_not_synced_is_rejected_not_fatal(self):
        """An Answer can reach the server before the Student it points at."""
        response = self._push([
            {
                "model": "Answer",
                "data": {
                    "id": str(uuid.uuid4()),
                    "student": str(uuid.uuid4()),
                    "activity_sheet": str(uuid.uuid4()),
                    "updated_at": timezone.now().isoformat(),
                },
            }
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "rejected")

    def test_unknown_model_is_rejected(self):
        response = self._push([{"model": "Wizard", "data": {"id": str(uuid.uuid4())}}])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "rejected")

    def test_malformed_body_returns_400_not_500(self):
        response = self.client.post("/sync/push", [], format="json")
        self.assertEqual(response.status_code, 400)

    def test_pull_with_unparseable_since_returns_400_not_500(self):
        response = self.client.get("/sync/pull", {"since": "not-a-timestamp"})
        self.assertEqual(response.status_code, 400)

    def test_pull_with_naive_since_is_accepted(self):
        response = self.client.get("/sync/pull", {"since": "2020-01-01T00:00:00"})
        self.assertEqual(response.status_code, 200)
        self.assertIn("Student", response.data["changes"])
