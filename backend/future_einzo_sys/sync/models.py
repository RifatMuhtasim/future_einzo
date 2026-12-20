import uuid

from django.db import models


class SyncableModel(models.Model):
    """Abstract base for every model that can be synced offline <-> server.

    Gives each syncable record a client-generatable UUID primary key (so
    offline clients can create records without server round-trips), an
    `updated_at` timestamp used for last-write-wins conflict resolution,
    and an `is_deleted` flag for soft deletes (so deletions can sync too).
    """

    # editable=True so DRF serializers accept a client-generated UUID instead
    # of treating the primary key as read-only and silently discarding it.
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_deleted = models.BooleanField(default=False)

    class Meta:
        abstract = True
