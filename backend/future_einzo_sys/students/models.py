import uuid

from django.db import models
from django.db.models import Q

from accounts.uploads import student_photo_path
from accounts.validators import validate_image_size
from sync.models import SyncableModel

from .constants import AdmissionStatus, BloodGroup, GradeLevel, RequestStatus


class Student(SyncableModel):
    full_name = models.CharField(max_length=255)
    date_of_birth = models.DateField(null=True, blank=True)
    grade_level = models.CharField(max_length=50, blank=True)
    school = models.ForeignKey(
        "accounts.School", on_delete=models.CASCADE, related_name="students"
    )
    teacher = models.ForeignKey(
        "accounts.Account",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="students",
    )
    # An uploaded file rather than a URL: the school owns the image, and a
    # URL would let a parent point the portal at arbitrary third-party hosts.
    # Offline (JSON) sync never writes it; uploads go through the portal API.
    photo = models.ImageField(
        upload_to=student_photo_path, blank=True, validators=[validate_image_size]
    )
    blood_group = models.CharField(max_length=3, choices=BloodGroup.choices, blank=True)
    parent = models.ForeignKey(
        "accounts.Account",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="children",
        limit_choices_to={"role": "parent"},
    )
    requested_class = models.CharField(max_length=20, choices=GradeLevel.choices, blank=True)
    # Defaults to accepted: a student a teacher adds offline is already enrolled.
    # The parent portal sets draft/requested explicitly.
    admission_status = models.CharField(
        max_length=20, choices=AdmissionStatus.choices, default=AdmissionStatus.ACCEPTED
    )

    def __str__(self):
        return self.full_name


class AdmissionRequest(models.Model):
    """One admission decision cycle for a student. Kept as rows, not just a
    status on Student, so every accept/reject stays auditable. Not sync-
    registered: admins work online."""

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=True)
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name="admission_requests")
    requested_class = models.CharField(max_length=20, choices=GradeLevel.choices)
    status = models.CharField(
        max_length=20, choices=RequestStatus.choices, default=RequestStatus.PENDING
    )
    decided_by = models.ForeignKey(
        "accounts.Account",
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="admission_decisions",
    )
    decided_at = models.DateTimeField(null=True, blank=True)
    notes = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        constraints = [
            # A student can have many past requests but only one open at a time.
            models.UniqueConstraint(
                fields=["student"],
                condition=Q(status=RequestStatus.PENDING),
                name="one_pending_admission_request_per_student",
            ),
        ]

    def __str__(self):
        return f"{self.student} -> {self.requested_class} ({self.status})"


class ImpersonationLog(models.Model):
    """Who opened which profile "as" its parent or student, and when.

    "View as" does not swap the caller's role or token: the staff member keeps
    acting as themselves, and each use leaves a row here. Append-only.
    """

    class Mode(models.TextChoices):
        PARENT = "parent", "Parent"
        STUDENT = "student", "Student"

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    school = models.ForeignKey("accounts.School", on_delete=models.CASCADE, related_name="+")
    actor = models.ForeignKey("accounts.Account", on_delete=models.PROTECT, related_name="impersonations")
    target_student = models.ForeignKey(Student, on_delete=models.PROTECT, related_name="+")
    target_parent = models.ForeignKey(
        "accounts.Account", on_delete=models.PROTECT, null=True, blank=True, related_name="+"
    )
    mode = models.CharField(max_length=10, choices=Mode.choices)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.actor} viewed {self.target_student} as {self.mode}"
