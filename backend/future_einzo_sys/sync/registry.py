"""Maps the model name clients use in sync payloads to the Django model
and serializer that handle it. Add an entry here for every syncable model."""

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

SYNC_REGISTRY = {
    "Student": (Student, StudentSyncSerializer),
    "Skill": (Skill, SkillSyncSerializer),
    "ActivitySheet": (ActivitySheet, ActivitySheetSyncSerializer),
    "Answer": (Answer, AnswerSyncSerializer),
    "Report": (Report, ReportSyncSerializer),
}
