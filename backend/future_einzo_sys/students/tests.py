import io
import unittest

from django.core.files.uploadedfile import SimpleUploadedFile
from django.test import TestCase, override_settings
from PIL import Image
from rest_framework.test import APITestCase

from accounts.testing import login_as, make_account, make_school

from .constants import AdmissionStatus, RequestStatus
from .models import AdmissionRequest, Student


def png_bytes(size=(8, 8)):
    buffer = io.BytesIO()
    Image.new("RGB", size, "teal").save(buffer, "PNG")
    return buffer.getvalue()


class PortalFixture(APITestCase):
    def setUp(self):
        self.school_a = make_school("school-a")
        self.school_b = make_school("school-b")
        self.owner_a = make_account(self.school_a, "owner")
        self.admin_a = make_account(self.school_a, "admin")
        self.teacher_a = make_account(self.school_a, "teacher")
        self.parent_a = make_account(self.school_a, "parent")
        self.parent_a2 = make_account(self.school_a, "parent")
        self.admin_b = make_account(self.school_b, "admin")
        self.parent_b = make_account(self.school_b, "parent")

    def as_(self, account):
        self.client.credentials()
        login_as(self.client, account)

    def make_requested(self, school, parent, name="Child", cls="class_1"):
        student = Student.objects.create(
            school=school, parent=parent, full_name=name, requested_class=cls,
            admission_status=AdmissionStatus.REQUESTED,
        )
        request = AdmissionRequest.objects.create(student=student, requested_class=cls)
        return student, request


class ParentStudentTests(PortalFixture):
    def test_parent_creates_a_draft_child_owned_by_themselves(self):
        self.as_(self.parent_a)
        response = self.client.post(
            "/api/portal/students/",
            {"full_name": "Little One", "blood_group": "O+", "requested_class": "nursery",
             # none of these may be set by a parent:
             "parent": str(self.parent_a2.pk), "school": self.school_b.pk,
             "admission_status": "accepted", "grade_level": "Class 5"},
            format="json",
        )
        self.assertEqual(response.status_code, 201, response.data)
        student = Student.objects.get(pk=response.data["id"])
        self.assertEqual(student.parent_id, self.parent_a.pk)
        self.assertEqual(student.school_id, self.school_a.pk)
        self.assertEqual(student.admission_status, AdmissionStatus.DRAFT)
        self.assertEqual(student.grade_level, "")
        self.assertFalse(student.admission_requests.exists())

    def test_request_admission_in_one_call_creates_student_and_pending_request(self):
        self.as_(self.parent_a)
        response = self.client.post(
            "/api/portal/students/",
            {"full_name": "Applicant", "requested_class": "play", "request_admission": True},
            format="json",
        )
        self.assertEqual(response.status_code, 201, response.data)
        student = Student.objects.get(pk=response.data["id"])
        self.assertEqual(student.admission_status, AdmissionStatus.REQUESTED)
        pending = student.admission_requests.get()
        self.assertEqual((pending.status, pending.requested_class), (RequestStatus.PENDING, "play"))

    def test_request_admission_requires_a_class(self):
        self.as_(self.parent_a)
        response = self.client.post(
            "/api/portal/students/",
            {"full_name": "No Class", "request_admission": True},
            format="json",
        )
        self.assertEqual(response.status_code, 400)
        self.assertFalse(Student.objects.filter(full_name="No Class").exists())

    def test_draft_then_request_admission_and_no_double_request(self):
        self.as_(self.parent_a)
        created = self.client.post(
            "/api/portal/students/", {"full_name": "Later", "requested_class": "class_2"}, format="json"
        )
        url = f"/api/portal/students/{created.data['id']}/request-admission/"
        self.assertEqual(self.client.post(url).status_code, 200)
        self.assertEqual(self.client.post(url).status_code, 400)
        self.assertEqual(AdmissionRequest.objects.filter(student_id=created.data["id"]).count(), 1)

    def test_parent_sees_only_their_own_children(self):
        mine = Student.objects.create(full_name="Mine", school=self.school_a, parent=self.parent_a)
        Student.objects.create(full_name="Sibling's", school=self.school_a, parent=self.parent_a2)
        Student.objects.create(full_name="Other school", school=self.school_b, parent=self.parent_b)
        self.as_(self.parent_a)
        names = [s["full_name"] for s in self.client.get("/api/portal/students/").data]
        self.assertEqual(names, ["Mine"])
        other = Student.objects.get(full_name="Sibling's")
        self.assertEqual(self.client.get(f"/api/portal/students/{other.pk}/").status_code, 404)
        self.assertEqual(
            self.client.patch(f"/api/portal/students/{other.pk}/", {"full_name": "x"}, format="json").status_code, 404
        )
        self.assertEqual(self.client.get(f"/api/portal/students/{mine.pk}/").status_code, 200)

    def test_parent_cannot_change_admission_status_parent_or_grade(self):
        student = Student.objects.create(
            full_name="Mine", school=self.school_a, parent=self.parent_a,
            admission_status=AdmissionStatus.DRAFT,
        )
        self.as_(self.parent_a)
        response = self.client.patch(
            f"/api/portal/students/{student.pk}/",
            {"full_name": "Renamed", "admission_status": "accepted",
             "parent": str(self.parent_a2.pk), "grade_level": "Class 5"},
            format="json",
        )
        self.assertEqual(response.status_code, 200)
        student.refresh_from_db()
        self.assertEqual(student.full_name, "Renamed")
        self.assertEqual(student.admission_status, AdmissionStatus.DRAFT)
        self.assertEqual(student.parent_id, self.parent_a.pk)
        self.assertEqual(student.grade_level, "")

    def test_parent_uploads_a_photo_and_oversized_or_fake_images_are_refused(self):
        student = Student.objects.create(full_name="Mine", school=self.school_a, parent=self.parent_a)
        self.as_(self.parent_a)
        url = f"/api/portal/students/{student.pk}/"
        import tempfile
        with override_settings(MEDIA_ROOT=tempfile.mkdtemp()):
            ok = self.client.patch(
                url, {"photo": SimpleUploadedFile("p.png", png_bytes(), "image/png")}, format="multipart"
            )
            self.assertEqual(ok.status_code, 200, ok.data)
            self.assertTrue(ok.data["photo"])
            fake = self.client.patch(
                url, {"photo": SimpleUploadedFile("p.png", b"not an image", "image/png")}, format="multipart"
            )
            self.assertEqual(fake.status_code, 400)
            with override_settings(MAX_IMAGE_UPLOAD_BYTES=10):
                big = self.client.patch(
                    url, {"photo": SimpleUploadedFile("p.png", png_bytes(), "image/png")}, format="multipart"
                )
                self.assertEqual(big.status_code, 400)


class StaffStudentTests(PortalFixture):
    def setUp(self):
        super().setUp()
        self.s1 = Student.objects.create(full_name="Alpha", school=self.school_a, grade_level="Class 1",
                                         requested_class="class_1", parent=self.parent_a)
        self.s2 = Student.objects.create(full_name="Beta", school=self.school_a, grade_level="Nursery",
                                         requested_class="nursery")
        Student.objects.create(full_name="Other school", school=self.school_b)

    def test_staff_list_is_school_scoped_and_filterable_by_class(self):
        for account in (self.owner_a, self.admin_a, self.teacher_a):
            self.as_(account)
            names = sorted(s["full_name"] for s in self.client.get("/api/portal/students/").data)
            self.assertEqual(names, ["Alpha", "Beta"], account.role)
        self.as_(self.admin_a)
        filtered = self.client.get("/api/portal/students/", {"requested_class": "nursery"}).data
        self.assertEqual([s["full_name"] for s in filtered], ["Beta"])

    def test_class_filter_matches_enrolled_and_applicants_but_teachers_only_enrolled(self):
        applicant = Student.objects.create(
            full_name="Applicant", school=self.school_a, requested_class="class_1",
            admission_status=AdmissionStatus.REQUESTED,
        )
        self.as_(self.admin_a)
        names = sorted(s["full_name"] for s in self.client.get("/api/portal/students/", {"class": "class_1"}).data)
        self.assertEqual(names, ["Alpha", "Applicant"])
        self.as_(self.teacher_a)
        names = [s["full_name"] for s in self.client.get("/api/portal/students/", {"class": "class_1"}).data]
        self.assertEqual(names, ["Alpha"])  # applicants' requested class stays hidden
        self.assertEqual(self.client.get("/api/portal/students/", {"class": "bogus"}).data, [])
        self.assertTrue(applicant.pk)

    def test_staff_cannot_open_another_schools_student(self):
        other = Student.objects.get(full_name="Other school")
        self.as_(self.admin_a)
        self.assertEqual(self.client.get(f"/api/portal/students/{other.pk}/").status_code, 404)
        self.assertEqual(
            self.client.patch(f"/api/portal/students/{other.pk}/", {"full_name": "x"}, format="json").status_code, 404
        )

    def test_teacher_can_edit_but_never_sees_admission_data(self):
        self.as_(self.teacher_a)
        body = self.client.get(f"/api/portal/students/{self.s1.pk}/").data
        for field in ("admission_status", "latest_admission", "requested_class"):
            self.assertNotIn(field, body)
        response = self.client.patch(
            f"/api/portal/students/{self.s1.pk}/",
            {"full_name": "Alpha Edited", "admission_status": "rejected"}, format="json",
        )
        self.assertEqual(response.status_code, 200)
        self.s1.refresh_from_db()
        self.assertEqual(self.s1.full_name, "Alpha Edited")
        self.assertEqual(self.s1.admission_status, AdmissionStatus.ACCEPTED)

    def test_teacher_cannot_filter_by_admission_status(self):
        self.as_(self.teacher_a)
        everything = self.client.get("/api/portal/students/", {"admission_status": "draft"}).data
        self.assertEqual(len(everything), 2)  # filter ignored, not honoured

    def test_manager_sees_admission_status(self):
        self.as_(self.admin_a)
        self.assertEqual(self.client.get(f"/api/portal/students/{self.s1.pk}/").data["admission_status"], "accepted")

    def test_teacher_cannot_create_students_in_the_portal(self):
        self.as_(self.teacher_a)
        self.assertEqual(
            self.client.post("/api/portal/students/", {"full_name": "No"}, format="json").status_code, 403
        )

    def test_admin_can_only_attach_a_parent_from_their_own_school(self):
        self.as_(self.admin_a)
        url = f"/api/portal/students/{self.s2.pk}/"
        self.assertEqual(self.client.patch(url, {"parent": str(self.parent_b.pk)}, format="json").status_code, 400)
        self.assertEqual(self.client.patch(url, {"parent": str(self.parent_a2.pk)}, format="json").status_code, 200)

    def test_admin_adds_parent_with_students_atomically(self):
        self.as_(self.admin_a)
        response = self.client.post(
            "/api/admin/parents/",
            {"full_name": "Karim", "phone": "01955555555",
             "students": [
                 {"full_name": "Kid One", "requested_class": "play", "request_admission": True},
                 {"full_name": "Kid Two"},
             ]},
            format="json",
        )
        self.assertEqual(response.status_code, 201, response.data)
        kids = Student.objects.filter(parent_id=response.data["id"]).order_by("full_name")
        self.assertEqual([k.school_id for k in kids], [self.school_a.pk] * 2)
        self.assertEqual([k.admission_status for k in kids], ["requested", "draft"])
        self.assertEqual(AdmissionRequest.objects.filter(student__in=kids).count(), 1)

    def test_failed_student_rolls_back_the_parent(self):
        self.as_(self.admin_a)
        response = self.client.post(
            "/api/admin/parents/",
            {"full_name": "Karim", "phone": "01955555555",
             "students": [{"full_name": "Bad", "request_admission": True}]},  # no class
            format="json",
        )
        self.assertEqual(response.status_code, 400)
        self.assertFalse(self.school_a.accounts.filter(phone="01955555555").exists())


class AdmissionQueueTests(PortalFixture):
    def setUp(self):
        super().setUp()
        self.student1, self.req1 = self.make_requested(self.school_a, self.parent_a, "Mine", "class_1")
        self.student2, self.req2 = self.make_requested(self.school_a, self.parent_a2, "Theirs", "nursery")
        self.student_b, self.req_b = self.make_requested(self.school_b, self.parent_b, "B child", "class_1")

    def test_teacher_cannot_see_or_decide_admission_requests(self):
        self.as_(self.teacher_a)
        self.assertEqual(self.client.get("/api/admissions/").status_code, 403)
        response = self.client.post(f"/api/admissions/{self.req1.pk}/decide/", {"decision": "accepted"}, format="json")
        self.assertEqual(response.status_code, 403)
        self.req1.refresh_from_db()
        self.assertEqual(self.req1.status, RequestStatus.PENDING)

    def test_parent_sees_only_their_own_childrens_requests(self):
        self.as_(self.parent_a)
        rows = self.client.get("/api/admissions/").data
        self.assertEqual([r["student_name"] for r in rows], ["Mine"])

    def test_parent_cannot_decide(self):
        self.as_(self.parent_a)
        response = self.client.post(f"/api/admissions/{self.req1.pk}/decide/", {"decision": "accepted"}, format="json")
        self.assertEqual(response.status_code, 403)

    def test_admin_queue_is_school_scoped_and_filterable(self):
        self.as_(self.admin_a)
        rows = self.client.get("/api/admissions/").data
        self.assertEqual(sorted(r["student_name"] for r in rows), ["Mine", "Theirs"])
        nursery = self.client.get("/api/admissions/", {"requested_class": "nursery"}).data
        self.assertEqual([r["student_name"] for r in nursery], ["Theirs"])

    def test_school_filter_cannot_widen_beyond_own_school(self):
        self.as_(self.admin_a)
        rows = self.client.get("/api/admissions/", {"school": self.school_b.pk}).data
        self.assertEqual(rows, [])

    def test_admin_accepts_and_the_decision_is_recorded(self):
        self.as_(self.admin_a)
        response = self.client.post(
            f"/api/admissions/{self.req1.pk}/decide/", {"decision": "accepted", "notes": "Welcome"}, format="json"
        )
        self.assertEqual(response.status_code, 200, response.data)
        self.req1.refresh_from_db()
        self.student1.refresh_from_db()
        self.assertEqual(self.req1.status, RequestStatus.ACCEPTED)
        self.assertEqual(self.req1.decided_by_id, self.admin_a.pk)
        self.assertIsNotNone(self.req1.decided_at)
        self.assertEqual(self.req1.notes, "Welcome")
        self.assertEqual(self.student1.admission_status, AdmissionStatus.ACCEPTED)
        self.assertEqual(self.student1.grade_level, "Class 1")

    def test_admin_rejects_and_parent_sees_the_outcome(self):
        self.as_(self.owner_a)
        self.client.post(f"/api/admissions/{self.req1.pk}/decide/", {"decision": "rejected", "notes": "Full"}, format="json")
        self.student1.refresh_from_db()
        self.assertEqual(self.student1.admission_status, AdmissionStatus.REJECTED)
        self.as_(self.parent_a)
        child = self.client.get(f"/api/portal/students/{self.student1.pk}/").data
        self.assertEqual(child["latest_admission"]["status"], "rejected")
        self.assertEqual(child["latest_admission"]["notes"], "Full")

    def test_a_request_cannot_be_decided_twice(self):
        self.as_(self.admin_a)
        url = f"/api/admissions/{self.req1.pk}/decide/"
        self.assertEqual(self.client.post(url, {"decision": "accepted"}, format="json").status_code, 200)
        self.assertEqual(self.client.post(url, {"decision": "rejected"}, format="json").status_code, 409)
        self.student1.refresh_from_db()
        self.assertEqual(self.student1.admission_status, AdmissionStatus.ACCEPTED)

    def test_admin_cannot_decide_another_schools_request(self):
        self.as_(self.admin_a)
        response = self.client.post(f"/api/admissions/{self.req_b.pk}/decide/", {"decision": "accepted"}, format="json")
        self.assertEqual(response.status_code, 404)
        self.req_b.refresh_from_db()
        self.student_b.refresh_from_db()
        self.assertEqual(self.req_b.status, RequestStatus.PENDING)
        self.assertEqual(self.student_b.admission_status, AdmissionStatus.REQUESTED)

    def test_rejected_student_can_apply_again(self):
        self.as_(self.admin_a)
        self.client.post(f"/api/admissions/{self.req1.pk}/decide/", {"decision": "rejected"}, format="json")
        self.as_(self.parent_a)
        again = self.client.post(f"/api/portal/students/{self.student1.pk}/request-admission/")
        self.assertEqual(again.status_code, 200)
        self.assertEqual(self.student1.admission_requests.count(), 2)  # history kept

    def test_database_allows_only_one_pending_request_per_student(self):
        from django.db import IntegrityError, transaction
        with self.assertRaises(IntegrityError), transaction.atomic():
            AdmissionRequest.objects.create(student=self.student1, requested_class="class_1")


class ImpersonationTests(PortalFixture):
    def setUp(self):
        super().setUp()
        self.student = Student.objects.create(full_name="Kid", school=self.school_a, parent=self.parent_a)
        self.other = Student.objects.create(full_name="Far", school=self.school_b, parent=self.parent_b)

    def view_as(self, student, mode="parent"):
        return self.client.post("/api/impersonation/", {"student": str(student.pk), "mode": mode}, format="json")

    def test_every_staff_role_can_view_as_and_each_use_is_logged(self):
        from .models import ImpersonationLog
        for account in (self.owner_a, self.admin_a, self.teacher_a):
            self.as_(account)
            response = self.view_as(self.student)
            self.assertEqual(response.status_code, 201, account.role)
            self.assertEqual(response.data["parent"]["id"], str(self.parent_a.pk))
        logs = ImpersonationLog.objects.filter(target_student=self.student)
        self.assertEqual(logs.count(), 3)
        log = logs.get(actor=self.teacher_a)
        self.assertEqual((log.target_parent_id, log.school_id, log.mode), (self.parent_a.pk, self.school_a.pk, "parent"))
        self.assertIsNotNone(log.created_at)

    def test_view_as_student_mode_is_logged_too(self):
        from .models import ImpersonationLog
        self.as_(self.admin_a)
        self.assertEqual(self.view_as(self.student, "student").status_code, 201)
        self.assertEqual(ImpersonationLog.objects.get().mode, "student")

    def test_staff_cannot_view_as_a_student_of_another_school(self):
        from .models import ImpersonationLog
        self.as_(self.admin_a)
        self.assertEqual(self.view_as(self.other).status_code, 404)
        self.assertFalse(ImpersonationLog.objects.exists())

    def test_parents_cannot_impersonate(self):
        self.as_(self.parent_a)
        self.assertEqual(self.view_as(self.student).status_code, 403)

    def test_view_as_does_not_change_the_callers_role(self):
        self.as_(self.teacher_a)
        self.view_as(self.student)
        self.assertEqual(self.client.get("/api/auth/me/").data["role"], "teacher")
        self.assertEqual(self.client.get("/api/admissions/").status_code, 403)

    def test_only_managers_read_the_log_and_only_their_schools(self):
        self.as_(self.admin_b)
        self.view_as(self.other)
        self.as_(self.admin_a)
        self.view_as(self.student)
        rows = self.client.get("/api/impersonation-logs/").data
        self.assertEqual([r["student_name"] for r in rows], ["Kid"])
        self.as_(self.teacher_a)
        self.assertEqual(self.client.get("/api/impersonation-logs/").status_code, 403)


class ReviewRegressionTests(PortalFixture):
    """Bugs found in review: each of these failed before it was fixed."""

    def test_teacher_cannot_reassign_a_students_parent(self):
        student = Student.objects.create(full_name="Kid", school=self.school_a, parent=self.parent_a)
        self.as_(self.teacher_a)
        response = self.client.patch(
            f"/api/portal/students/{student.pk}/", {"parent": str(self.parent_a2.pk)}, format="json"
        )
        self.assertEqual(response.status_code, 200)
        student.refresh_from_db()
        self.assertEqual(student.parent_id, self.parent_a.pk)

    def test_class_applied_for_is_locked_while_a_request_is_pending(self):
        student, _ = self.make_requested(self.school_a, self.parent_a, "Locked", "class_1")
        for account in (self.parent_a, self.admin_a):
            self.as_(account)
            self.client.patch(f"/api/portal/students/{student.pk}/", {"requested_class": "class_5"}, format="json")
            student.refresh_from_db()
            self.assertEqual(student.requested_class, "class_1", account.role)

    def test_parent_cannot_change_the_class_after_admission_is_decided(self):
        student = Student.objects.create(
            full_name="Done", school=self.school_a, parent=self.parent_a,
            requested_class="class_1", admission_status=AdmissionStatus.ACCEPTED,
        )
        self.as_(self.parent_a)
        self.client.patch(f"/api/portal/students/{student.pk}/", {"requested_class": "class_5"}, format="json")
        student.refresh_from_db()
        self.assertEqual(student.requested_class, "class_1")

    def test_a_draft_can_still_change_its_class(self):
        student = Student.objects.create(
            full_name="Draft", school=self.school_a, parent=self.parent_a,
            requested_class="class_1", admission_status=AdmissionStatus.DRAFT,
        )
        self.as_(self.parent_a)
        response = self.client.patch(f"/api/portal/students/{student.pk}/", {"requested_class": "class_2"}, format="json")
        self.assertEqual(response.status_code, 200)
        student.refresh_from_db()
        self.assertEqual(student.requested_class, "class_2")

    def test_uploaded_photo_filenames_are_not_guessable(self):
        import tempfile
        student = Student.objects.create(full_name="Mine", school=self.school_a, parent=self.parent_a)
        self.as_(self.parent_a)
        with override_settings(MEDIA_ROOT=tempfile.mkdtemp()):
            response = self.client.patch(
                f"/api/portal/students/{student.pk}/",
                {"photo": SimpleUploadedFile("my-childs-name.png", png_bytes(), "image/png")},
                format="multipart",
            )
        self.assertEqual(response.status_code, 200, response.data)
        self.assertNotIn("my-childs-name", response.data["photo"])
        self.assertTrue(response.data["photo"].endswith(".png"))


class FrontendContractTests(TestCase):
    """The frontends' shared vocabulary (frontend/shared/src/domain.ts) must list
    exactly the values the backend accepts. If one side changes alone, the UI
    offers choices the API rejects (or hides ones it accepts)."""

    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        from pathlib import Path

        from django.conf import settings

        path = Path(settings.BASE_DIR).parent.parent / "frontend" / "shared" / "src" / "domain.ts"
        if not path.exists():
            raise unittest.SkipTest("frontend/shared is not part of this checkout")
        cls.source = path.read_text()

    def union(self, name):
        import re

        match = re.search(rf"export type {name} = ([^\n]+(?:\n\s*\|[^\n]+)*)", self.source)
        self.assertIsNotNone(match, f"type {name} not found in domain.ts")
        return re.findall(r"'([^']+)'", match.group(1))

    def test_role_admission_status_and_request_status_match(self):
        from accounts.models import Role
        from .constants import AdmissionStatus, RequestStatus

        self.assertEqual(self.union("Role"), [value for value, _ in Role.choices])
        self.assertEqual(self.union("AdmissionStatus"), [value for value, _ in AdmissionStatus.choices])
        self.assertEqual(self.union("RequestStatus"), [value for value, _ in RequestStatus.choices])

    def test_class_levels_match_in_value_label_and_order(self):
        import re

        from .constants import GradeLevel

        block = self.source[self.source.index("export const GRADE_LEVELS"):self.source.index("] as const")]
        pairs = re.findall(r"value: '([^']+)', label: '([^']+)'", block)
        self.assertEqual(pairs, list(GradeLevel.choices))

    def test_blood_groups_match(self):
        import re

        from .constants import BloodGroup

        block = self.source[self.source.index("export const BLOOD_GROUPS"):]
        listed = re.findall(r"'([^']+)'", block.split("] as const")[0])
        self.assertEqual(listed, [value for value, _ in BloodGroup.choices])
