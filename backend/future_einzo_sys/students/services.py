"""Admission workflow rules, kept out of the views so both the parent flow and
the admin "add parent" flow go through exactly the same checks."""

from django.db import transaction
from django.utils import timezone
from rest_framework.exceptions import APIException, ValidationError

from .constants import AdmissionStatus, GradeLevel, RequestStatus
from .models import AdmissionRequest, Student


class Conflict(APIException):
    status_code = 409
    default_detail = "This request has already been decided."
    default_code = "conflict"


@transaction.atomic
def request_admission(student):
    """Opens an admission request for a draft (or previously rejected) student."""
    student = Student.objects.select_for_update().get(pk=student.pk)
    if not student.requested_class:
        raise ValidationError({"requested_class": "Choose the class to apply for first."})
    if student.admission_status not in (AdmissionStatus.DRAFT, AdmissionStatus.REJECTED):
        raise ValidationError(
            {"detail": f"A student with status '{student.admission_status}' cannot request admission."}
        )
    request = AdmissionRequest.objects.create(
        student=student, requested_class=student.requested_class
    )
    student.admission_status = AdmissionStatus.REQUESTED
    student.save(update_fields=["admission_status", "updated_at"])
    return request


@transaction.atomic
def decide_admission(admission_request_id, decider, decision, notes=""):
    """Accepts or rejects a pending request. Raises Conflict if it was already
    decided (e.g. two admins clicking at once): the row lock makes the second
    one see the first one's result."""
    request = (
        AdmissionRequest.objects.select_for_update()
        .select_related("student")
        .get(pk=admission_request_id)
    )
    if request.status != RequestStatus.PENDING:
        raise Conflict()

    accepted = decision == RequestStatus.ACCEPTED
    request.status = RequestStatus.ACCEPTED if accepted else RequestStatus.REJECTED
    request.decided_by = decider
    request.decided_at = timezone.now()
    request.notes = notes
    request.save()

    student = request.student
    student.admission_status = AdmissionStatus.ACCEPTED if accepted else AdmissionStatus.REJECTED
    fields = ["admission_status", "updated_at"]
    if accepted and not student.grade_level:
        student.grade_level = GradeLevel(request.requested_class).label
        fields.append("grade_level")
    student.save(update_fields=fields)
    return request


@transaction.atomic
def create_student_for_parent(parent, data):
    """Creates a student at the parent's school, optionally opening the
    admission request straight away. Used by the admin "add parent" flow."""
    student = Student.objects.create(
        school=parent.school,
        parent=parent,
        full_name=data["full_name"],
        date_of_birth=data.get("date_of_birth"),
        blood_group=data.get("blood_group", ""),
        requested_class=data.get("requested_class", ""),
        admission_status=AdmissionStatus.DRAFT,
    )
    if data.get("request_admission"):
        request_admission(student)
        student.refresh_from_db()
    return student
