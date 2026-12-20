from rest_framework.routers import DefaultRouter

from django.urls import path

from .views import (
    AdmissionRequestViewSet,
    ImpersonationLogViewSet,
    ImpersonationView,
    StudentViewSet,
)

router = DefaultRouter()
router.register("portal/students", StudentViewSet, basename="portal-student")
router.register("admissions", AdmissionRequestViewSet, basename="admission")
router.register("impersonation-logs", ImpersonationLogViewSet, basename="impersonation-log")

urlpatterns = [path("impersonation/", ImpersonationView.as_view(), name="impersonation")] + router.urls
