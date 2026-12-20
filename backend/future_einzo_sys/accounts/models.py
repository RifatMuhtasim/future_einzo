from django.contrib.auth.models import AbstractUser
from django.db import models


class School(models.Model):
    name = models.CharField(max_length=255)
    address = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return self.name


class User(AbstractUser):
    """A teacher (or other staff) account. Not a syncable model itself --
    accounts are managed server-side, only the data they own is synced."""

    class Role(models.TextChoices):
        TEACHER = "teacher", "Teacher"
        SCHOOL_ADMIN = "school_admin", "School Admin"
        SYSTEM_ADMIN = "system_admin", "System Admin"

    role = models.CharField(max_length=20, choices=Role.choices, default=Role.TEACHER)
    school = models.ForeignKey(
        School, on_delete=models.SET_NULL, null=True, blank=True, related_name="users"
    )

    def __str__(self):
        return self.username
