from datetime import timezone as dt_timezone

from django.utils import timezone
from django.utils.dateparse import parse_datetime
from rest_framework import status
from rest_framework.exceptions import ValidationError
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .registry import SYNC_REGISTRY


def parse_sync_timestamp(raw):
    """Parses a client timestamp into an aware datetime.

    Clients run on devices with their own clock and locale, so a timestamp may
    arrive malformed or without a timezone. Returns None when it cannot be
    parsed; naive values are assumed to be UTC so they stay comparable with the
    aware timestamps the database returns.
    """
    if not raw:
        return None
    try:
        parsed = parse_datetime(raw)
    except ValueError:
        return None
    if parsed is None:
        return None
    if timezone.is_naive(parsed):
        return timezone.make_aware(parsed, dt_timezone.utc)
    return parsed


class SyncPushView(APIView):
    """Accepts a batch of changed records from a client and upserts each by
    UUID, resolving conflicts with last-write-wins on `updated_at`.

    Expected payload:
        {"changes": [{"model": "Student", "data": {...}}, ...]}
    """

    permission_classes = [IsAuthenticated]

    def post(self, request):
        payload = request.data
        if not isinstance(payload, dict):
            return Response(
                {"detail": "Expected an object with a 'changes' list."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        changes = payload.get("changes", [])
        if not isinstance(changes, list):
            return Response(
                {"detail": "'changes' must be a list."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        results = [self._apply_change(change) for change in changes]
        return Response({"results": results}, status=status.HTTP_200_OK)

    def _apply_change(self, change):
        if not isinstance(change, dict):
            return self._rejected(None, None, "Each change must be an object.")

        model_name = change.get("model")
        data = change.get("data")
        if not isinstance(data, dict):
            return self._rejected(model_name, None, "Change is missing a 'data' object.")

        registry_entry = SYNC_REGISTRY.get(model_name)
        if registry_entry is None:
            return self._rejected(
                model_name, data.get("id"), f"Unknown syncable model '{model_name}'."
            )

        model, serializer_class = registry_entry
        record_id = data.get("id")
        if not record_id:
            return self._rejected(model_name, None, "Missing id.")

        try:
            instance = model.objects.filter(pk=record_id).first()
        except (ValueError, ValidationError, model.DoesNotExist):
            # A malformed UUID reaches the database as an invalid lookup value.
            return self._rejected(model_name, str(record_id), "Malformed id.")

        incoming_updated_at = parse_sync_timestamp(data.get("updated_at"))

        if (
            instance is not None
            and incoming_updated_at is not None
            and instance.updated_at >= incoming_updated_at
        ):
            return {
                "model": model_name,
                "id": str(record_id),
                "status": "conflict_skipped",
                "server_updated_at": instance.updated_at,
            }

        # Creates must satisfy every required field; only updates are partial,
        # so a client may send just the fields it changed.
        serializer = serializer_class(
            instance=instance, data=data, partial=instance is not None
        )
        if not serializer.is_valid():
            # One bad record must not discard the rest of an offline client's
            # batch, so report it per record instead of failing the request.
            return self._rejected(model_name, str(record_id), serializer.errors)

        saved = serializer.save()
        return {
            "model": model_name,
            "id": str(saved.pk),
            "status": "accepted",
            "server_updated_at": saved.updated_at,
        }

    @staticmethod
    def _rejected(model_name, record_id, detail):
        return {
            "model": model_name,
            "id": record_id,
            "status": "rejected",
            "detail": detail,
        }


class SyncPullView(APIView):
    """Returns every syncable record changed after `since`, across all
    syncable models.

    GET /sync/pull?since=<ISO-8601 timestamp>
    """

    permission_classes = [IsAuthenticated]

    def get(self, request):
        since_param = request.query_params.get("since")
        since = parse_sync_timestamp(since_param)
        if since_param and since is None:
            return Response(
                {"detail": f"Could not parse 'since' value {since_param!r}."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        # Read the clock before querying so a record saved mid-request is
        # picked up by the next pull rather than skipped.
        server_time = timezone.now()
        changes = {}

        for model_name, (model, serializer_class) in SYNC_REGISTRY.items():
            queryset = model.objects.all()
            if since is not None:
                queryset = queryset.filter(updated_at__gt=since)
            changes[model_name] = serializer_class(queryset, many=True).data

        return Response({"server_time": server_time, "changes": changes}, status=status.HTTP_200_OK)
