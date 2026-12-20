from rest_framework import serializers

from accounts.models import Account, Role

from .constants import AdmissionStatus, RequestStatus
from .models import AdmissionRequest, ImpersonationLog, Student

ADMISSION_FIELDS = ("admission_status", "latest_admission")


class ParentSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = Account
        fields = ["id", "full_name", "email", "phone"]
        read_only_fields = fields


class AdmissionRequestSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source="student.full_name", read_only=True)
    student_photo = serializers.ImageField(source="student.photo", read_only=True)
    blood_group = serializers.CharField(source="student.blood_group", read_only=True)
    parent = ParentSummarySerializer(source="student.parent", read_only=True)
    decided_by_name = serializers.CharField(source="decided_by.full_name", read_only=True, default=None)

    class Meta:
        model = AdmissionRequest
        fields = [
            "id", "student", "student_name", "student_photo", "blood_group", "parent",
            "requested_class", "status", "decided_by_name", "decided_at", "notes", "created_at",
        ]
        read_only_fields = fields


class DecisionSerializer(serializers.Serializer):
    decision = serializers.ChoiceField(choices=[RequestStatus.ACCEPTED, RequestStatus.REJECTED])
    notes = serializers.CharField(required=False, allow_blank=True, max_length=2000, default="")


class StudentInputSerializer(serializers.Serializer):
    """The fields a student is created with, shared by the portal endpoint and
    the admin's "add parent with students" flow."""

    full_name = serializers.CharField(max_length=255)
    date_of_birth = serializers.DateField(required=False, allow_null=True)
    blood_group = serializers.ChoiceField(
        choices=Student._meta.get_field("blood_group").choices, required=False, allow_blank=True
    )
    requested_class = serializers.ChoiceField(
        choices=Student._meta.get_field("requested_class").choices, required=False, allow_blank=True
    )
    request_admission = serializers.BooleanField(required=False, default=False)

    def validate(self, attrs):
        if attrs.get("request_admission") and not attrs.get("requested_class"):
            raise serializers.ValidationError(
                {"requested_class": "Choose the class to apply for."}
            )
        return attrs


class StudentPortalSerializer(serializers.ModelSerializer):
    """The student as the portal sees it, shaped by the caller's role:
    parents may only edit their own child's personal details; teachers never
    see admission data; only owner/admin may reassign the parent."""

    latest_admission = serializers.SerializerMethodField()
    parent_name = serializers.CharField(source="parent.full_name", read_only=True, default=None)
    # Write-only convenience: open an admission request in the same call.
    request_admission = serializers.BooleanField(write_only=True, required=False, default=False)

    class Meta:
        model = Student
        fields = [
            "id", "full_name", "date_of_birth", "grade_level", "photo", "blood_group",
            "parent", "parent_name", "requested_class", "admission_status",
            "latest_admission", "request_admission", "school", "updated_at",
        ]
        read_only_fields = ["id", "school", "admission_status", "updated_at"]

    def get_latest_admission(self, student):
        latest = next(iter(student.admission_requests.all()), None)  # prefetched, newest first
        if latest is None:
            return None
        return {
            "id": str(latest.id),
            "status": latest.status,
            "requested_class": latest.requested_class,
            "decided_at": latest.decided_at,
            "notes": latest.notes,
        }

    def get_fields(self):
        fields = super().get_fields()
        user = self.context["request"].user
        if user.role == Role.PARENT:
            # A parent edits their child's profile, not school bookkeeping.
            fields["grade_level"].read_only = True
        if user.role in (Role.PARENT, Role.TEACHER):
            # Only owner/admin decide which parent a student belongs to.
            fields["parent"].read_only = True
        if user.role == Role.TEACHER:
            for name in (*ADMISSION_FIELDS, "request_admission", "requested_class"):
                fields.pop(name, None)
        if "parent" in fields and not fields["parent"].read_only:
            fields["parent"].queryset = Account.objects.filter(
                school=user.school, role=Role.PARENT
            )
        return fields

    def validate(self, attrs):
        # Not a model field, so it is lifted out of the data before saving and
        # read back by the view as `want_request_admission`.
        self.want_request_admission = attrs.pop("request_admission", False)
        self._check_class_not_locked(attrs.get("requested_class"))
        if self.want_request_admission and not (
            attrs.get("requested_class") or getattr(self.instance, "requested_class", "")
        ):
            raise serializers.ValidationError(
                {"requested_class": "Choose the class to apply for."}
            )
        return attrs

    def _check_class_not_locked(self, new_class):
        """The class applied for must match the request on file: it is frozen
        while a request is pending, and parents cannot reopen it once decided."""
        student = self.instance
        if student is None or new_class is None or new_class == student.requested_class:
            return
        role = self.context["request"].user.role
        status = student.admission_status
        if status == AdmissionStatus.REQUESTED or (
            status == AdmissionStatus.ACCEPTED and role == Role.PARENT
        ):
            raise serializers.ValidationError(
                {"requested_class": "The class cannot be changed after an admission request is sent."}
            )


class ImpersonationRequestSerializer(serializers.Serializer):
    student = serializers.UUIDField()
    mode = serializers.ChoiceField(choices=ImpersonationLog.Mode.choices)


class ImpersonationLogSerializer(serializers.ModelSerializer):
    actor_name = serializers.CharField(source="actor.full_name", read_only=True)
    student_name = serializers.CharField(source="target_student.full_name", read_only=True)
    parent_name = serializers.CharField(source="target_parent.full_name", read_only=True, default=None)

    class Meta:
        model = ImpersonationLog
        fields = ["id", "actor", "actor_name", "target_student", "student_name",
                  "target_parent", "parent_name", "mode", "created_at"]
        read_only_fields = fields
