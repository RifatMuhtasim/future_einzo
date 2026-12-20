import hashlib
import secrets
import uuid
from datetime import timedelta

from django.contrib.auth.base_user import AbstractBaseUser, BaseUserManager
from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import Q
from django.utils import timezone

from .domains import host_variants, normalize_domain, reserved_hosts
from .identifiers import normalize_email, normalize_phone
from .modes import SchoolMode
from .uploads import (
    account_photo_path,
    school_cover_path,
    school_gallery_path,
    school_gallery_thumb_path,
    school_logo_path,
)
from .validators import validate_image_size


class School(models.Model):
    """A tenant. Every tenant-owned record points at exactly one School."""

    name = models.CharField(max_length=255)
    slug = models.SlugField(max_length=63, unique=True)
    address = models.CharField(max_length=255, blank=True)
    mode = models.CharField(
        max_length=30, choices=SchoolMode.choices, default=SchoolMode.KINDERGARTEN
    )
    # Kindergartens are paid tenants; the other modes are free. Only carried
    # for now: billing is not wired yet.
    is_commercial = models.BooleanField(default=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name


class SchoolDomain(models.Model):
    """An address a school's portal is served at: www.idealschool.com in
    production, localhost:5100 in development. Operator-managed (Django admin)
    on purpose: if tenants could claim any domain themselves, one could
    register another organisation's name before they do."""

    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name="domains")
    # host[:port], normalised; unique across all schools so a host maps to one.
    domain = models.CharField(max_length=253, unique=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["domain"]

    def __str__(self):
        return self.domain

    def _check_not_reserved(self):
        if any(variant in reserved_hosts() for variant in host_variants(self.domain)):
            raise ValidationError(
                {"domain": "This address belongs to the platform itself and cannot be a school's domain."}
            )

    def clean(self):
        self.domain = normalize_domain(self.domain)
        self._check_not_reserved()
        # idealschool.com and www.idealschool.com are served as one site, so they
        # may not belong to two different schools.
        twin = host_variants(self.domain)[1]
        clash = SchoolDomain.objects.filter(domain=twin).exclude(school_id=self.school_id).first()
        if clash is not None:
            raise ValidationError(
                {"domain": f"{twin} is already used by another school, and it is the same site."}
            )

    def save(self, *args, **kwargs):
        self.domain = normalize_domain(self.domain)
        self._check_not_reserved()  # also enforced outside admin forms (shell, scripts)
        super().save(*args, **kwargs)


class SchoolPage(models.Model):
    """The public, bilingual marketing page of one school.

    `content` is a JSON block keyed by locale ({"bn": {...}, "en": {...}}),
    matching ActivitySheet.content, so adding a language needs no migration.
    Branding images sit on real columns because they are uploaded files.
    """

    school = models.OneToOneField(School, on_delete=models.CASCADE, related_name="page")
    logo = models.ImageField(upload_to=school_logo_path, blank=True, validators=[validate_image_size])
    cover_photo = models.ImageField(
        upload_to=school_cover_path, blank=True, validators=[validate_image_size]
    )
    content = models.JSONField(default=dict, blank=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Page of {self.school}"


class SchoolPhoto(models.Model):
    """One photo in a school's public gallery.

    A row (not a key in SchoolPage.content) because it is an uploaded file:
    the upload is size-capped and verified by Pillow like every other image,
    and a small thumbnail is generated so phones on slow networks never have
    to download the original. Not syncable; deleting removes the files.
    """

    MAX_PER_SCHOOL = 24

    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name="photos")
    image = models.ImageField(
        upload_to=school_gallery_path, validators=[validate_image_size],
        width_field="width", height_field="height",
    )
    width = models.PositiveIntegerField(default=0, editable=False)
    height = models.PositiveIntegerField(default=0, editable=False)
    thumbnail = models.ImageField(upload_to=school_gallery_thumb_path, blank=True, editable=False)
    caption_bn = models.CharField(max_length=200, blank=True)
    caption_en = models.CharField(max_length=200, blank=True)
    position = models.PositiveSmallIntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["position", "created_at"]

    def __str__(self):
        return f"Photo of {self.school} ({self.pk})"


class User(AbstractUser):
    """A platform operator who signs in to Django admin. Portal accounts
    (owner, admin, teacher, parent) are `Account` rows instead, because a
    global username cannot express "the same email at two schools"."""

    def __str__(self):
        return self.username


class Role(models.TextChoices):
    OWNER = "owner", "Owner"
    ADMIN = "admin", "Admin"
    TEACHER = "teacher", "Teacher"
    PARENT = "parent", "Parent"


STAFF_ROLES = (Role.OWNER, Role.ADMIN, Role.TEACHER)
MANAGER_ROLES = (Role.OWNER, Role.ADMIN)


class AccountManager(BaseUserManager):
    def create_account(self, school, role, password, *, full_name="", email=None, phone=None, **extra):
        account = self.model(
            school=school, role=role, full_name=full_name, email=email, phone=phone, **extra
        )
        account.full_clean(exclude=["password"])
        account.set_password(password)
        account.save()
        return account


class Account(AbstractBaseUser):
    """A tenant-scoped portal identity.

    Not a django.contrib.auth User: the same email or phone may exist at many
    schools as unrelated accounts, but only once within a school. That is a
    composite (school, email) / (school, phone) uniqueness the DB enforces.
    Passwords use Django's hashers via AbstractBaseUser.set_password.
    """

    # editable=True mirrors SyncableModel's id so ids stay client-suppliable.
    id = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=True)
    school = models.ForeignKey(School, on_delete=models.CASCADE, related_name="accounts")
    role = models.CharField(max_length=20, choices=Role.choices)
    full_name = models.CharField(max_length=255)
    email = models.EmailField(null=True, blank=True)
    phone = models.CharField(max_length=20, null=True, blank=True)
    photo = models.ImageField(upload_to=account_photo_path, blank=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    USERNAME_FIELD = "id"
    REQUIRED_FIELDS = []

    objects = AccountManager()

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["school", "email"],
                condition=Q(email__isnull=False),
                name="account_unique_school_email",
            ),
            models.UniqueConstraint(
                fields=["school", "phone"],
                condition=Q(phone__isnull=False),
                name="account_unique_school_phone",
            ),
            models.CheckConstraint(
                check=Q(email__isnull=False) | Q(phone__isnull=False),
                name="account_has_email_or_phone",
            ),
        ]

    def __str__(self):
        return f"{self.full_name} ({self.role}, {self.school.slug})"

    @property
    def is_staff_role(self):
        return self.role in STAFF_ROLES

    @property
    def is_manager(self):
        return self.role in MANAGER_ROLES

    def clean(self):
        # Blank strings become NULL so "no email" never collides with another
        # "no email" under the unique constraint.
        self.email = normalize_email(self.email)
        self.phone = normalize_phone(self.phone)
        if not self.email and not self.phone:
            raise ValidationError("An email address or phone number is required.")

    def save(self, *args, **kwargs):
        self.email = normalize_email(self.email)
        self.phone = normalize_phone(self.phone)
        super().save(*args, **kwargs)


def _hash_key(key):
    return hashlib.sha256(key.encode()).hexdigest()


class AccountToken(models.Model):
    """An expiring API token for an Account.

    Only the SHA-256 of the key is stored, so a database leak does not hand out
    working tokens. The plaintext key exists only in the login response.
    """

    LIFETIME = timedelta(days=30)

    key_hash = models.CharField(max_length=64, unique=True)
    account = models.ForeignKey(Account, on_delete=models.CASCADE, related_name="tokens")
    created = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField()

    @classmethod
    def issue(cls, account):
        key = secrets.token_hex(20)
        token = cls.objects.create(
            key_hash=_hash_key(key), account=account, expires_at=timezone.now() + cls.LIFETIME
        )
        return key, token

    @classmethod
    def lookup(cls, key):
        return (
            cls.objects.select_related("account", "account__school")
            .filter(key_hash=_hash_key(key), expires_at__gt=timezone.now())
            .first()
        )
