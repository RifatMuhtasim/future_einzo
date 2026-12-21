from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError as DjangoValidationError
from rest_framework import serializers

from students.serializers import StudentInputSerializer

from .domains import primary_domain
from .identifiers import normalize_email, normalize_phone
from .models import Account, School, SchoolPage, SchoolPhoto
from .page_content import content_errors


class SchoolSummarySerializer(serializers.ModelSerializer):
    class Meta:
        model = School
        fields = ["id", "name", "slug", "mode"]  # is_commercial stays internal


class AccountSerializer(serializers.ModelSerializer):
    school = SchoolSummarySerializer(read_only=True)

    class Meta:
        model = Account
        fields = ["id", "role", "full_name", "email", "phone", "photo", "school"]
        read_only_fields = fields


class IdentifierFieldsMixin:
    """Shared email-or-phone validation and per-school duplicate detection."""

    def validate_email(self, value):
        return normalize_email(value)

    def validate_phone(self, value):
        try:
            return normalize_phone(value)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(exc.messages)

    def validate_password(self, value):
        try:
            validate_password(value)
        except DjangoValidationError as exc:
            raise serializers.ValidationError(exc.messages)
        return value

    def check_identifiers(self, attrs, school):
        email, phone = attrs.get("email"), attrs.get("phone")
        if not email and not phone:
            raise serializers.ValidationError("Provide an email address or a phone number.")
        errors = {}
        if email and Account.objects.filter(school=school, email=email).exists():
            errors["email"] = "An account with this email already exists at this school."
        if phone and Account.objects.filter(school=school, phone=phone).exists():
            errors["phone"] = "An account with this phone number already exists at this school."
        if errors:
            raise serializers.ValidationError(errors)


class SignupSerializer(IdentifierFieldsMixin, serializers.Serializer):
    school = serializers.SlugField()
    full_name = serializers.CharField(max_length=255)
    email = serializers.EmailField(required=False, allow_blank=True, allow_null=True)
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True, allow_null=True)
    password = serializers.CharField(write_only=True, trim_whitespace=False)

    def validate(self, attrs):
        school = School.objects.filter(slug=attrs["school"], is_active=True).first()
        if school is None:
            raise serializers.ValidationError({"school": "Unknown school."})
        self.check_identifiers(attrs, school)
        attrs["school"] = school
        return attrs


class LoginSerializer(serializers.Serializer):
    school = serializers.SlugField()
    identifier = serializers.CharField()
    password = serializers.CharField(trim_whitespace=False)


class ParentCreateSerializer(IdentifierFieldsMixin, serializers.Serializer):
    """Admin-side creation. The school comes from the caller, never the body."""

    full_name = serializers.CharField(max_length=255)
    email = serializers.EmailField(required=False, allow_blank=True, allow_null=True)
    phone = serializers.CharField(max_length=20, required=False, allow_blank=True, allow_null=True)
    # Optional: parents who cannot self-register usually have no password yet,
    # so the server generates one and returns it exactly once.
    password = serializers.CharField(
        write_only=True, required=False, allow_blank=True, trim_whitespace=False
    )
    # Children created together with the parent, in the same transaction.
    students = StudentInputSerializer(many=True, required=False)

    def validate(self, attrs):
        self.check_identifiers(attrs, self.context["request"].user.school)
        return attrs


class SchoolPageSerializer(serializers.ModelSerializer):
    """Owner/admin editing view of the marketing page."""

    logo = serializers.ImageField(required=False, allow_null=True)
    cover_photo = serializers.ImageField(required=False, allow_null=True)
    # Read-only: domains are connected by the platform operator, not self-served.
    domains = serializers.SerializerMethodField()

    class Meta:
        model = SchoolPage
        fields = ["logo", "cover_photo", "content", "domains", "updated_at"]
        read_only_fields = ["updated_at", "domains"]

    def get_domains(self, page):
        return list(page.school.domains.filter(is_active=True).values_list("domain", flat=True))

    def validate_content(self, value):
        errors = content_errors(value)
        if errors:
            raise serializers.ValidationError(errors)
        return value


class SchoolPhotoSerializer(serializers.ModelSerializer):
    """Owner/admin view of one gallery photo. The image is set once on upload;
    afterwards only the captions and the order can change."""

    class Meta:
        model = SchoolPhoto
        fields = ["id", "image", "thumbnail", "width", "height", "caption_bn", "caption_en", "position", "created_at"]
        read_only_fields = ["id", "thumbnail", "width", "height", "created_at"]

    def get_fields(self):
        fields = super().get_fields()
        if self.instance is not None:
            fields["image"].read_only = True
        return fields


def public_gallery(school, request):
    """The gallery as an anonymous visitor sees it: URLs, intrinsic size (so
    the page can reserve space and avoid layout shift) and both captions."""

    def url(image):
        return request.build_absolute_uri(image.url) if image else None

    return [
        {
            "id": str(photo.pk),
            "url": url(photo.image),
            "thumbnail": url(photo.thumbnail) or url(photo.image),
            "width": photo.width,
            "height": photo.height,
            "caption": {"bn": photo.caption_bn, "en": photo.caption_en},
        }
        for photo in school.photos.all()
    ]


class PublicSchoolPageSerializer(serializers.Serializer):
    """What an anonymous visitor may see: the school's public identity and
    page content, nothing internal (no is_commercial, accounts or students)."""

    def to_representation(self, school):
        page = getattr(school, "page", None)
        request = self.context["request"]

        def url(image):
            return request.build_absolute_uri(image.url) if image else None

        return {
            "school": {
                "name": school.name,
                "slug": school.slug,
                "mode": school.mode,
                "address": school.address,
            },
            # Lets the shared-host school search send visitors to the school's own
            # address (www.idealschool.com, or localhost:5100 in development).
            "domain": primary_domain(school),
            "logo": url(page.logo) if page else None,
            "cover_photo": url(page.cover_photo) if page else None,
            "content": page.content if page else {},
            "gallery": public_gallery(school, request),
        }


class OwnProfileSerializer(serializers.ModelSerializer):
    """What a signed-in user may change about themselves. Email and phone are
    login identifiers, so changing them is deliberately not offered here."""

    photo = serializers.ImageField(required=False, allow_null=True)

    class Meta:
        model = Account
        fields = ["full_name", "photo"]
