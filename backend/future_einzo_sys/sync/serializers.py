from rest_framework import serializers

from reports.models import Report
from sheets.models import Answer, ActivitySheet, Skill
from students.models import Student


class StudentSyncSerializer(serializers.ModelSerializer):
    class Meta:
        model = Student
        fields = [
            "id",
            "full_name",
            "date_of_birth",
            "grade_level",
            "school",
            "teacher",
            "photo",
            "blood_group",
            "parent",
            "requested_class",
            "admission_status",
            "updated_at",
            "is_deleted",
        ]
        # photo (file upload), parent and admission_status are owned by the
        # online portal workflow; an offline client reads them but never
        # writes them, so a stale queued edit cannot undo an admin's decision.
        read_only_fields = ["updated_at", "photo", "parent", "admission_status"]

    def validate(self, attrs):
        # A teacher must belong to the same school as the student they teach.
        teacher = attrs.get("teacher")
        school = attrs.get("school") or getattr(self.instance, "school", None)
        if teacher is not None and school is not None and teacher.school_id != school.pk:
            raise serializers.ValidationError({"teacher": "Teacher belongs to a different school."})
        return attrs


class SkillSyncSerializer(serializers.ModelSerializer):
    class Meta:
        model = Skill
        fields = ["id", "name", "subject", "description", "updated_at", "is_deleted"]
        read_only_fields = ["updated_at"]


class ActivitySheetSyncSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActivitySheet
        fields = ["id", "title", "subject", "skills", "content", "updated_at", "is_deleted"]
        read_only_fields = ["updated_at"]


class AnswerSyncSerializer(serializers.ModelSerializer):
    class Meta:
        model = Answer
        fields = [
            "id",
            "activity_sheet",
            "student",
            "content",
            "submitted_at",
            "updated_at",
            "is_deleted",
        ]
        read_only_fields = ["updated_at"]


class ReportSyncSerializer(serializers.ModelSerializer):
    class Meta:
        model = Report
        fields = [
            "id",
            "student",
            "period_start",
            "period_end",
            "summary",
            "data",
            "updated_at",
            "is_deleted",
        ]
        read_only_fields = ["updated_at"]
