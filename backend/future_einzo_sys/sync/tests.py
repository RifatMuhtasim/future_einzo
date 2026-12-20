import uuid
from datetime import timedelta

from django.utils import timezone
from rest_framework.test import APITestCase

from accounts.models import Account
from accounts.testing import login_as, make_account, make_school
from reports.models import Report
from sheets.models import ActivitySheet, Answer, Skill
from students.models import Student


class SyncPushPullTests(APITestCase):
    def setUp(self):
        self.school = make_school("test-school")
        self.teacher = make_account(self.school, "teacher")
        login_as(self.client, self.teacher)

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
        self.school = make_school("robustness-school")
        self.teacher = make_account(self.school, "teacher")
        login_as(self.client, self.teacher)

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

    def test_malformed_record_id_is_rejected_not_fatal(self):
        response = self._push([
            {"model": "Student", "data": {"id": "not-a-uuid", "full_name": "X", "school": self.school.pk}}
        ])
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["status"], "rejected")

    def test_pull_with_naive_since_is_accepted(self):
        response = self.client.get("/sync/pull", {"since": "2020-01-01T00:00:00"})
        self.assertEqual(response.status_code, 200)
        self.assertIn("Student", response.data["changes"])


class SyncTenantScopingTests(APITestCase):
    """Sync must never cross a school boundary, in either direction."""

    def setUp(self):
        self.school_a = make_school("school-a")
        self.school_b = make_school("school-b")
        self.teacher_a = make_account(self.school_a, "teacher")
        self.teacher_b = make_account(self.school_b, "teacher")

        self.student_a = Student.objects.create(full_name="Student A", school=self.school_a)
        self.student_b = Student.objects.create(full_name="Student B", school=self.school_b)
        self.sheet = ActivitySheet.objects.create(title="Shared sheet")
        self.skill = Skill.objects.create(name="Shared skill")
        self.answer_a = Answer.objects.create(
            activity_sheet=self.sheet, student=self.student_a
        )
        self.answer_b = Answer.objects.create(
            activity_sheet=self.sheet, student=self.student_b
        )
        self.report_a = Report.objects.create(student=self.student_a)
        self.report_b = Report.objects.create(student=self.student_b)
        login_as(self.client, self.teacher_a)

    def _push(self, model, data):
        data.setdefault("updated_at", (timezone.now() + timedelta(seconds=30)).isoformat())
        response = self.client.post(
            "/sync/push", {"changes": [{"model": model, "data": data}]}, format="json"
        )
        self.assertEqual(response.status_code, 200)
        return response.data["results"][0]

    def _pulled_ids(self, model):
        response = self.client.get("/sync/pull")
        self.assertEqual(response.status_code, 200)
        return {record["id"] for record in response.data["changes"][model]}

    def test_pull_returns_only_own_school_students(self):
        ids = self._pulled_ids("Student")
        self.assertEqual(ids, {str(self.student_a.pk)})

    def test_pull_returns_only_own_school_answers_and_reports(self):
        self.assertEqual(self._pulled_ids("Answer"), {str(self.answer_a.pk)})
        self.assertEqual(self._pulled_ids("Report"), {str(self.report_a.pk)})

    def test_pull_returns_shared_curriculum_to_every_school(self):
        self.assertEqual(self._pulled_ids("ActivitySheet"), {str(self.sheet.pk)})
        self.assertEqual(self._pulled_ids("Skill"), {str(self.skill.pk)})
        login_as(self.client, self.teacher_b)
        self.assertEqual(self._pulled_ids("ActivitySheet"), {str(self.sheet.pk)})

    def test_push_cannot_create_student_in_another_school(self):
        new_id = str(uuid.uuid4())
        result = self._push(
            "Student", {"id": new_id, "full_name": "Smuggled", "school": self.school_b.pk}
        )
        self.assertEqual(result["status"], "rejected")
        self.assertFalse(Student.objects.filter(pk=new_id).exists())

    def test_push_cannot_overwrite_another_schools_student(self):
        result = self._push(
            "Student",
            {"id": str(self.student_b.pk), "full_name": "Hijacked", "school": self.school_a.pk},
        )
        self.assertEqual(result["status"], "rejected")
        self.student_b.refresh_from_db()
        self.assertEqual(self.student_b.full_name, "Student B")
        self.assertEqual(self.student_b.school_id, self.school_b.pk)

    def test_push_cannot_soft_delete_another_schools_student(self):
        result = self._push(
            "Student",
            {"id": str(self.student_b.pk), "is_deleted": True, "full_name": "Student B",
             "school": self.school_b.pk},
        )
        self.assertEqual(result["status"], "rejected")
        self.student_b.refresh_from_db()
        self.assertFalse(self.student_b.is_deleted)

    def test_push_cannot_move_own_student_to_another_school(self):
        result = self._push(
            "Student",
            {"id": str(self.student_a.pk), "school": self.school_b.pk},
        )
        self.assertEqual(result["status"], "rejected")
        self.student_a.refresh_from_db()
        self.assertEqual(self.student_a.school_id, self.school_a.pk)

    def test_push_cannot_attach_answer_to_another_schools_student(self):
        new_id = str(uuid.uuid4())
        result = self._push(
            "Answer",
            {"id": new_id, "student": str(self.student_b.pk),
             "activity_sheet": str(self.sheet.pk)},
        )
        self.assertEqual(result["status"], "rejected")
        self.assertFalse(Answer.objects.filter(pk=new_id).exists())

    def test_push_cannot_overwrite_another_schools_report(self):
        result = self._push(
            "Report",
            {"id": str(self.report_b.pk), "student": str(self.student_a.pk), "summary": "x"},
        )
        self.assertEqual(result["status"], "rejected")
        self.report_b.refresh_from_db()
        self.assertEqual(self.report_b.student_id, self.student_b.pk)

    def test_push_can_still_create_in_own_school(self):
        new_id = str(uuid.uuid4())
        result = self._push(
            "Student", {"id": new_id, "full_name": "Mine", "school": self.school_a.pk}
        )
        self.assertEqual(result["status"], "accepted")

    def test_push_of_shared_curriculum_is_rejected_for_school_accounts(self):
        result = self._push(
            "ActivitySheet", {"id": str(self.sheet.pk), "title": "Rewritten for everyone"}
        )
        self.assertEqual(result["status"], "rejected")
        self.sheet.refresh_from_db()
        self.assertEqual(self.sheet.title, "Shared sheet")

    def test_parent_accounts_cannot_use_sync(self):
        parent = make_account(self.school_a, "parent")
        login_as(self.client, parent)
        self.assertEqual(self.client.get("/sync/pull").status_code, 403)
        self.assertEqual(
            self.client.post("/sync/push", {"changes": []}, format="json").status_code, 403
        )

    def test_deactivated_account_token_is_refused(self):
        Account.objects.filter(pk=self.teacher_a.pk).update(is_active=False)
        self.assertEqual(self.client.get("/sync/pull").status_code, 401)


class StudentProfileSyncTests(APITestCase):
    """The portal fields ride along with offline sync without breaking it."""

    def setUp(self):
        self.school = make_school("profile-school")
        self.teacher = make_account(self.school, "teacher")
        self.parent = make_account(self.school, "parent")
        login_as(self.client, self.teacher)

    def test_new_profile_fields_round_trip_through_push_and_pull(self):
        student_id = str(uuid.uuid4())
        response = self.client.post(
            "/sync/push",
            {"changes": [{"model": "Student", "data": {
                "id": student_id, "full_name": "Round Trip", "school": self.school.pk,
                "blood_group": "AB+", "requested_class": "class_3",
                "updated_at": timezone.now().isoformat(),
            }}]},
            format="json",
        )
        self.assertEqual(response.data["results"][0]["status"], "accepted")
        student = Student.objects.get(pk=student_id)
        self.assertEqual((student.blood_group, student.requested_class), ("AB+", "class_3"))

        pulled = {r["id"]: r for r in self.client.get("/sync/pull").data["changes"]["Student"]}[student_id]
        for field in ("blood_group", "requested_class", "admission_status", "parent", "photo"):
            self.assertIn(field, pulled)
        self.assertEqual(pulled["blood_group"], "AB+")
        self.assertEqual(pulled["admission_status"], "accepted")  # enrolled by the teacher

    def test_offline_push_cannot_set_admission_status_parent_or_photo(self):
        student = Student.objects.create(
            full_name="Guarded", school=self.school, admission_status="requested"
        )
        response = self.client.post(
            "/sync/push",
            {"changes": [{"model": "Student", "data": {
                "id": str(student.pk), "admission_status": "accepted", "parent": str(self.parent.pk),
                "photo": "students/photos/evil.png", "full_name": "Guarded 2",
                "updated_at": (timezone.now() + timedelta(seconds=30)).isoformat(),
            }}]},
            format="json",
        )
        self.assertEqual(response.data["results"][0]["status"], "accepted")
        student.refresh_from_db()
        self.assertEqual(student.full_name, "Guarded 2")
        self.assertEqual(student.admission_status, "requested")
        self.assertIsNone(student.parent_id)
        self.assertFalse(student.photo)

    def test_invalid_choice_values_are_rejected(self):
        response = self.client.post(
            "/sync/push",
            {"changes": [{"model": "Student", "data": {
                "id": str(uuid.uuid4()), "full_name": "Bad", "school": self.school.pk,
                "blood_group": "Z+", "updated_at": timezone.now().isoformat(),
            }}]},
            format="json",
        )
        self.assertEqual(response.data["results"][0]["status"], "rejected")

    def test_teacher_must_belong_to_the_students_school(self):
        other_teacher = make_account(make_school("elsewhere"), "teacher")
        response = self.client.post(
            "/sync/push",
            {"changes": [{"model": "Student", "data": {
                "id": str(uuid.uuid4()), "full_name": "X", "school": self.school.pk,
                "teacher": str(other_teacher.pk), "updated_at": timezone.now().isoformat(),
            }}]},
            format="json",
        )
        self.assertEqual(response.data["results"][0]["status"], "rejected")


class SyncMalformedValueTests(APITestCase):
    def setUp(self):
        self.school = make_school("malformed")
        login_as(self.client, make_account(self.school, "teacher"))

    def test_non_string_timestamp_is_ignored_not_a_server_error(self):
        for bad in (12345, {"a": 1}, ["x"], True):
            response = self.client.post(
                "/sync/push",
                {"changes": [{"model": "Student", "data": {
                    "id": str(uuid.uuid4()), "full_name": "T", "school": self.school.pk, "updated_at": bad,
                }}]},
                format="json",
            )
            self.assertEqual(response.status_code, 200, bad)
