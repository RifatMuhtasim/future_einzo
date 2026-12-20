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
            "updated_at",
            "is_deleted",
        ]
        read_only_fields = ["updated_at"]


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
