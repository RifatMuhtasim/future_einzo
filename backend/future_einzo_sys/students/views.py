from django.db import transaction
from django.db.models import Prefetch, Q
from rest_framework import mixins, viewsets
from rest_framework.decorators import action
from rest_framework.generics import get_object_or_404
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from accounts.models import MANAGER_ROLES, Role
from accounts.permissions import HasRole, IsManager, IsSameSchool, IsStaff

from . import services
from .constants import AdmissionStatus, GradeLevel
from .models import AdmissionRequest, ImpersonationLog, Student
from .serializers import (
    AdmissionRequestSerializer,
    DecisionSerializer,
    ImpersonationLogSerializer,
    ImpersonationRequestSerializer,
    ParentSummarySerializer,
    StudentPortalSerializer,
)

IsParentOrManager = HasRole.of(Role.PARENT, *MANAGER_ROLES)


class StudentViewSet(
    mixins.ListModelMixin,
    mixins.CreateModelMixin,
    mixins.RetrieveModelMixin,
    mixins.UpdateModelMixin,
    viewsets.GenericViewSet,
):
    """Students as the portal sees them (online, role-aware). The offline
    teacher app keeps using /sync/; both write the same rows.

    parent -> only their own children; owner/admin/teacher -> the whole school.
    Anything outside that scope is a 404, never a 403.
    """

    serializer_class = StudentPortalSerializer
    permission_classes = [IsAuthenticated, IsSameSchool]
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    http_method_names = ["get", "post", "patch", "head", "options"]

    def get_queryset(self):
        user = self.request.user
        queryset = Student.objects.filter(school=user.school, is_deleted=False).select_related(
            "parent"
        ).prefetch_related(
            Prefetch("admission_requests", queryset=AdmissionRequest.objects.order_by("-created_at"))
        )
        if user.role == Role.PARENT:
            queryset = queryset.filter(parent=user)

        params = self.request.query_params
        if value := params.get("requested_class"):
            queryset = queryset.filter(requested_class=value)
        if value := params.get("grade_level"):
            queryset = queryset.filter(grade_level=value)
        if value := params.get("class"):
            # One "class" filter for the portal's dropdown: enrolled students
            # match on grade_level, applicants (admins only) on requested_class.
            label = GradeLevel(value).label if value in GradeLevel.values else None
            if label is None:
                queryset = queryset.none()
            else:
                match = Q(grade_level__iexact=label)
                if user.role != Role.TEACHER:
                    match |= Q(requested_class=value)
                queryset = queryset.filter(match)
        if value := params.get("q"):
            queryset = queryset.filter(full_name__icontains=value)
        # Teachers cannot see admission data, so they cannot filter by it either.
        if (value := params.get("admission_status")) and user.role != Role.TEACHER:
            queryset = queryset.filter(admission_status=value)
        return queryset.order_by("full_name")

    def get_permissions(self):
        if self.action in ("create", "request_admission"):
            return [IsParentOrManager(), IsSameSchool()]
        return super().get_permissions()

    @transaction.atomic
    def perform_create(self, serializer):
        user = self.request.user
        want_request = serializer.want_request_admission
        extra = {"school": user.school, "admission_status": AdmissionStatus.DRAFT}
        if user.role == Role.PARENT:
            extra["parent"] = user
        student = serializer.save(**extra)
        if want_request:
            services.request_admission(student)
            student.refresh_from_db()

    @action(detail=True, methods=["post"], url_path="request-admission")
    def request_admission(self, request, pk=None):
        student = self.get_object()
        services.request_admission(student)
        return Response(self.get_serializer(self.get_queryset().get(pk=student.pk)).data)


class AdmissionRequestViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    """The admission queue.

    owner/admin -> this school's queue; parent -> requests for their own
    children; teacher -> 403. `school` is accepted as a filter but can only
    ever narrow to the caller's own school.
    """

    serializer_class = AdmissionRequestSerializer
    permission_classes = [IsParentOrManager, IsSameSchool]

    def get_queryset(self):
        user = self.request.user
        queryset = AdmissionRequest.objects.filter(student__school=user.school).select_related(
            "student", "student__parent", "decided_by"
        )
        if user.role == Role.PARENT:
            queryset = queryset.filter(student__parent=user)

        params = self.request.query_params
        if value := params.get("requested_class"):
            queryset = queryset.filter(requested_class=value)
        if value := params.get("status"):
            queryset = queryset.filter(status=value)
        if value := params.get("school"):
            queryset = queryset.filter(student__school=value) if value.isdigit() else queryset.none()
        return queryset

    @action(detail=True, methods=["post"], permission_classes=[IsManager, IsSameSchool])
    def decide(self, request, pk=None):
        admission_request = get_object_or_404(self.get_queryset(), pk=pk)  # other school -> 404
        self.check_object_permissions(request, admission_request)
        serializer = DecisionSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        decided = services.decide_admission(
            admission_request.pk,
            request.user,
            serializer.validated_data["decision"],
            serializer.validated_data["notes"],
        )
        decided = self.get_queryset().get(pk=decided.pk)
        return Response(self.get_serializer(decided).data)


class ImpersonationView(APIView):
    """Staff open a student's profile "as" the parent or student.

    Nothing about the caller's identity changes: they stay themselves, may
    only reach students of their own school (another school's id is a 404),
    and every call writes an ImpersonationLog row before the profile is
    returned. A teacher still gets the teacher's view of the data (no
    admission fields), so "viewing as a parent" never widens what they see.
    """

    permission_classes = [IsStaff]

    def post(self, request):
        serializer = ImpersonationRequestSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        student = get_object_or_404(
            Student.objects.filter(school=request.user.school, is_deleted=False),
            pk=serializer.validated_data["student"],
        )
        log = ImpersonationLog.objects.create(
            school=request.user.school,
            actor=request.user,
            target_student=student,
            target_parent=student.parent,
            mode=serializer.validated_data["mode"],
        )
        return Response(
            {
                "log": ImpersonationLogSerializer(log).data,
                "parent": ParentSummarySerializer(student.parent).data if student.parent else None,
            },
            status=201,
        )


class ImpersonationLogViewSet(mixins.ListModelMixin, viewsets.GenericViewSet):
    serializer_class = ImpersonationLogSerializer
    permission_classes = [IsManager]

    def get_queryset(self):
        return ImpersonationLog.objects.filter(school=self.request.user.school).select_related(
            "actor", "target_student", "target_parent"
        )
