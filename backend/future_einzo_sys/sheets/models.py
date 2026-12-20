from django.db import models

from sync.models import SyncableModel
from students.models import Student


class Skill(SyncableModel):
    name = models.CharField(max_length=255)
    subject = models.CharField(max_length=100, blank=True)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name


class ActivitySheet(SyncableModel):
    title = models.CharField(max_length=255)
    subject = models.CharField(max_length=100, blank=True)
    skills = models.ManyToManyField(Skill, related_name="activity_sheets", blank=True)
    content = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return self.title


class Answer(SyncableModel):
    activity_sheet = models.ForeignKey(
        ActivitySheet, on_delete=models.CASCADE, related_name="answers"
    )
    student = models.ForeignKey(
        Student, on_delete=models.CASCADE, related_name="answers"
    )
    content = models.JSONField(default=dict, blank=True)
    submitted_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"{self.student} - {self.activity_sheet}"
