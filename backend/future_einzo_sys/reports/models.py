from django.db import models

from sync.models import SyncableModel
from students.models import Student


class Report(SyncableModel):
    student = models.ForeignKey(Student, on_delete=models.CASCADE, related_name="reports")
    period_start = models.DateField(null=True, blank=True)
    period_end = models.DateField(null=True, blank=True)
    summary = models.TextField(blank=True)
    data = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return f"Report for {self.student} ({self.period_start} - {self.period_end})"
