"""Maps the model name clients use in sync payloads to the Django model,
serializer and tenancy rule that handle it. Add an entry here for every
syncable model.

`scope` is the ORM lookup that reaches the owning school:
  "school"          the model has a direct school FK
  "student__school" the model only reaches School through its student
  None              shared content, identical for every school
`tenant_writable` says whether a school-bound account may push the model.
Shared curriculum is read-only for tenants: one teacher's push would
otherwise rewrite the content every other school sees.
"""

from dataclasses import dataclass
from typing import Optional

from reports.models import Report
from sheets.models import Answer, ActivitySheet, Skill
from students.models import Student

from .serializers import (
    AnswerSyncSerializer,
    ActivitySheetSyncSerializer,
    ReportSyncSerializer,
    SkillSyncSerializer,
    StudentSyncSerializer,
)


@dataclass(frozen=True)
class SyncEntry:
    model: type
    serializer: type
    scope: Optional[str]
    tenant_writable: bool = True


SYNC_REGISTRY = {
    "Student": SyncEntry(Student, StudentSyncSerializer, scope="school"),
    "Skill": SyncEntry(Skill, SkillSyncSerializer, scope=None, tenant_writable=False),
    "ActivitySheet": SyncEntry(
        ActivitySheet, ActivitySheetSyncSerializer, scope=None, tenant_writable=False
    ),
    "Answer": SyncEntry(Answer, AnswerSyncSerializer, scope="student__school"),
    "Report": SyncEntry(Report, ReportSyncSerializer, scope="student__school"),
}


def scoped_queryset(entry, school_id):
    """The rows of `entry` that belong to `school_id` (all rows if shared)."""
    queryset = entry.model.objects.all()
    if entry.scope is None:
        return queryset
    return queryset.filter(**{entry.scope: school_id})


def school_id_from_validated(entry, validated):
    """The school a validated payload would attach the record to, or None when
    the payload does not carry the field (a partial update)."""
    if entry.scope is None:
        return None
    parts = entry.scope.split("__")
    if parts[0] not in validated:
        return None
    target = validated[parts[0]]
    if len(parts) == 1:
        return target.pk
    return getattr(target, parts[1] + "_id")
