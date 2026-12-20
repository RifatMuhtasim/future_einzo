from django.db import connection
from django.http import HttpResponse, JsonResponse


def root(request):
    return HttpResponse("Future Einzo backend is running.")


def health(request):
    """Liveness plus a database round-trip, for a load balancer or uptime
    monitor. Public and unauthenticated; reveals nothing but up/down."""
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT 1")
            cursor.fetchone()
    except Exception:
        return JsonResponse({"status": "unavailable"}, status=503)
    return JsonResponse({"status": "ok"})
