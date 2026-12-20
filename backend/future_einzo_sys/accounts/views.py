import logging

from django.db import IntegrityError, transaction
from django.utils.crypto import get_random_string
from django.shortcuts import get_object_or_404
from rest_framework import generics, serializers, status
from rest_framework.parsers import FormParser, JSONParser, MultiPartParser
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework.throttling import ScopedRateThrottle
from rest_framework.views import APIView

from students.serializers import StudentPortalSerializer
from students.services import create_student_for_parent

from .backends import TenantBackend
from .domains import school_for_host, school_for_origin
from .images import make_thumbnail
from .models import Account, AccountToken, Role, School, SchoolPage, SchoolPhoto
from .permissions import IsManager
from .serializers import (
    AccountSerializer,
    LoginSerializer,
    OwnProfileSerializer,
    ParentCreateSerializer,
    PublicSchoolPageSerializer,
    SchoolPageSerializer,
    SchoolPhotoSerializer,
    SchoolSummarySerializer,
    SignupSerializer,
)

# No 0/O/1/l/I so a password read aloud or copied from paper survives.
_PASSWORD_CHARS = "abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789"


security_log = logging.getLogger("future_einzo.security")


def _token_payload(request, account):
    key, token = AccountToken.issue(account)
    return {
        "token": key,
        "expires_at": token.expires_at,
        # The request in the context makes photo URLs absolute; a relative
        # /media/... path would resolve against the portal's own origin.
        "account": AccountSerializer(account, context={"request": request}).data,
    }


def _require_matching_domain(request, school):
    """A sign-in page served on one school's domain may only sign in to that
    school. The check uses the browser's Origin header, so it also stops a page
    on school A's domain from being repurposed to probe school B's accounts.
    Non-browser clients and unregistered origins (e.g. the shared portal host)
    are not restricted."""
    origin_school = school_for_origin(request)
    if origin_school is not None and (school is None or origin_school.pk != school.pk):
        security_log.warning(
            "Sign-in refused: page on %s (school %s) targeted another school (%s).",
            request.META.get("HTTP_ORIGIN", "?"), origin_school.slug, getattr(school, "slug", "unknown"),
        )
        raise serializers.ValidationError(
            {"school": "This page belongs to a different school."}
        )


class SignupView(APIView):
    """Parent self-signup, scoped to the school whose page the visitor is on."""

    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "signup"

    def post(self, request):
        serializer = SignupSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        _require_matching_domain(request, data["school"])
        try:
            with transaction.atomic():
                account = Account.objects.create_account(
                    data["school"],
                    Role.PARENT,  # self-signup can only ever create parents
                    data["password"],
                    full_name=data["full_name"],
                    email=data.get("email"),
                    phone=data.get("phone"),
                )
        except IntegrityError:
            # Lost a race against an identical signup; the DB constraint wins.
            raise serializers.ValidationError("An account with these details already exists.")
        return Response(_token_payload(request, account), status=status.HTTP_201_CREATED)


class LoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "auth"

    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data

        school = School.objects.filter(slug=data["school"], is_active=True).first()
        _require_matching_domain(request, school)
        account = TenantBackend().authenticate(school, data["identifier"], data["password"])
        if account is None:
            # One message for unknown school, unknown identifier and wrong
            # password alike, so the endpoint cannot be used to probe accounts.
            return Response(
                {"detail": "Invalid credentials."}, status=status.HTTP_401_UNAUTHORIZED
            )
        return Response(_token_payload(request, account))


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.auth.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)


class MeView(APIView):
    permission_classes = [IsAuthenticated]
    parser_classes = [JSONParser, MultiPartParser, FormParser]

    def get(self, request):
        return Response(AccountSerializer(request.user, context={"request": request}).data)

    def patch(self, request):
        serializer = OwnProfileSerializer(request.user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(AccountSerializer(request.user, context={"request": request}).data)


class ParentListCreateView(generics.ListCreateAPIView):
    """Owner/admin: list this school's parents, or create one on behalf of
    someone who cannot self-register."""

    permission_classes = [IsManager]
    serializer_class = ParentCreateSerializer

    def get_queryset(self):
        return Account.objects.filter(
            school=self.request.user.school, role=Role.PARENT
        ).order_by("full_name")

    def list(self, request, *args, **kwargs):
        return Response(
            AccountSerializer(self.get_queryset(), many=True, context={"request": request}).data
        )

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        data = serializer.validated_data
        password = data.get("password") or ""
        generated = not password
        if generated:
            password = get_random_string(10, _PASSWORD_CHARS)
        students = []
        try:
            with transaction.atomic():
                account = Account.objects.create_account(
                    request.user.school,
                    Role.PARENT,
                    password,
                    full_name=data["full_name"],
                    email=data.get("email"),
                    phone=data.get("phone"),
                )
                for child in data.get("students", []):
                    students.append(create_student_for_parent(account, child))
        except IntegrityError:
            raise serializers.ValidationError("An account with these details already exists.")
        body = AccountSerializer(account, context={"request": request}).data
        body["students"] = StudentPortalSerializer(
            students, many=True, context={"request": request}
        ).data
        if generated:
            body["temporary_password"] = password  # shown once, never stored in plaintext
        return Response(body, status=status.HTTP_201_CREATED)


class PublicSchoolPageView(APIView):
    """The unauthenticated marketing page of one school, looked up by slug.

    Deliberately separate from the portal API: no authentication classes (a
    stale or foreign token in the header is ignored, not trusted), read-only,
    throttled, and limited to active schools.
    """

    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "public"

    def get(self, request, slug):
        school = get_object_or_404(
            School.objects.select_related("page"), slug=slug, is_active=True
        )
        return Response(PublicSchoolPageSerializer(context={"request": request}).to_representation(school))


class SchoolPageEditView(generics.RetrieveUpdateAPIView):
    """Owner/admin edit the page of their own school. The school always comes
    from the caller, never from the URL or body, so another school's page
    cannot be addressed at all."""

    permission_classes = [IsManager]
    serializer_class = SchoolPageSerializer
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    http_method_names = ["get", "put", "patch", "head", "options"]

    def get_object(self):
        page, _ = SchoolPage.objects.get_or_create(school=self.request.user.school)
        return page

    def update(self, request, *args, **kwargs):
        kwargs["partial"] = True  # PUT and PATCH both only touch what was sent
        return super().update(request, *args, **kwargs)


class SchoolPhotoListView(generics.ListCreateAPIView):
    """Owner/admin list and upload their own school's gallery photos. The
    school comes from the caller, like every admin endpoint."""

    permission_classes = [IsManager]
    serializer_class = SchoolPhotoSerializer
    parser_classes = [MultiPartParser, FormParser, JSONParser]

    def get_queryset(self):
        return SchoolPhoto.objects.filter(school=self.request.user.school)

    def perform_create(self, serializer):
        school = self.request.user.school
        existing = SchoolPhoto.objects.filter(school=school)
        if existing.count() >= SchoolPhoto.MAX_PER_SCHOOL:
            raise serializers.ValidationError({"image": [f"A gallery holds at most {SchoolPhoto.MAX_PER_SCHOOL} photos."]})
        last = existing.order_by("-position").values_list("position", flat=True).first()
        photo = serializer.save(school=school, position=(last or 0) + 1)
        thumbnail = make_thumbnail(photo.image)
        if thumbnail:
            photo.thumbnail.save(thumbnail.name, thumbnail, save=True)


class SchoolPhotoDetailView(generics.RetrieveUpdateDestroyAPIView):
    """Edit a caption or the order, or delete a photo (and its files). Another
    school's photo is not in the queryset, so it is a 404."""

    permission_classes = [IsManager]
    serializer_class = SchoolPhotoSerializer
    parser_classes = [JSONParser, MultiPartParser, FormParser]
    http_method_names = ["get", "patch", "delete", "head", "options"]

    def get_queryset(self):
        return SchoolPhoto.objects.filter(school=self.request.user.school)

    def perform_destroy(self, instance):
        for image in (instance.image, instance.thumbnail):
            if image:
                image.delete(save=False)
        instance.delete()


class ResolveDomainView(APIView):
    """Which school is served at this address?

    The portal calls this on load with its own host (`window.location.host`)
    to learn its school. Also doubles as the "ask" endpoint for on-demand TLS
    (Caddy sends `?domain=`), so certificates are only issued for registered
    domains. Public by design; it exposes only what the school's own public
    page already shows.
    """

    authentication_classes = []
    permission_classes = [AllowAny]
    throttle_classes = [ScopedRateThrottle]
    throttle_scope = "public"

    def get(self, request):
        host = request.query_params.get("host") or request.query_params.get("domain") or ""
        school = school_for_host(host)
        if school is None:
            return Response({"detail": "No school is served at this address."}, status=404)
        return Response({"school": SchoolSummarySerializer(school).data})
