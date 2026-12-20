from django.conf import settings
from django.db import models

from sync.models import SyncableModel


class Student(SyncableModel):
    full_name = models.CharField(max_length=255)
    date_of_birth = models.DateField(null=True, blank=True)
    grade_level = models.CharField(max_length=50, blank=True)
    school = models.ForeignKey(
        "accounts.School", on_delete=models.CASCADE, related_name="students"
    )
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="students",
    )

    def __str__(self):
        return self.full_name
