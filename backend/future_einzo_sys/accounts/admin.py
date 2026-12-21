from django import forms
from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Account, AccountToken, School, SchoolDomain, SchoolPage, SchoolPhoto, User


class SchoolDomainInline(admin.TabularInline):
    model = SchoolDomain
    extra = 1
    fields = ("domain", "is_active")


@admin.register(School)
class SchoolAdmin(admin.ModelAdmin):
    inlines = [SchoolDomainInline]
    list_display = ("name", "slug", "mode", "is_commercial", "is_active")
    list_filter = ("mode", "is_commercial", "is_active")
    search_fields = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(User)
class PlatformUserAdmin(UserAdmin):
    """Platform operators only; schools' people are Accounts."""

    list_display = ("username", "email", "is_staff", "is_superuser")


class AccountAdminForm(forms.ModelForm):
    # The hash is never shown or edited; a new password goes through
    # set_password so it is hashed by Django's hashers.
    new_password = forms.CharField(
        required=False,
        widget=forms.PasswordInput,
        help_text="Leave blank to keep the current password.",
    )

    class Meta:
        model = Account
        fields = ["school", "role", "full_name", "email", "phone", "photo", "is_active"]

    def clean_email(self):
        return self.cleaned_data.get("email") or None

    def clean_phone(self):
        return self.cleaned_data.get("phone") or None

    def clean(self):
        cleaned = super().clean()
        # `_state.adding`, not `pk`: the UUID pk exists before the first save.
        if self.instance._state.adding and not cleaned.get("new_password"):
            self.add_error("new_password", "A password is required for a new account.")
        return cleaned

    def save(self, commit=True):
        account = super().save(commit=False)
        if self.cleaned_data.get("new_password"):
            account.set_password(self.cleaned_data["new_password"])
        if commit:
            account.save()
        return account


@admin.register(Account)
class AccountAdmin(admin.ModelAdmin):
    form = AccountAdminForm
    list_display = ("full_name", "school", "role", "email", "phone", "is_active")
    list_filter = ("school", "role", "is_active")
    search_fields = ("full_name", "email", "phone")
    fields = (
        "school", "role", "full_name", "email", "phone", "photo", "is_active", "new_password",
    )


@admin.register(AccountToken)
class AccountTokenAdmin(admin.ModelAdmin):
    list_display = ("account", "created", "expires_at")
    readonly_fields = ("account", "key_hash", "created", "expires_at")

    def has_add_permission(self, request):
        return False


@admin.register(SchoolPage)
class SchoolPageAdmin(admin.ModelAdmin):
    list_display = ("school", "updated_at")


@admin.register(SchoolPhoto)
class SchoolPhotoAdmin(admin.ModelAdmin):
    list_display = ("school", "caption_en", "position", "created_at")
    list_filter = ("school",)


@admin.register(SchoolDomain)
class SchoolDomainAdmin(admin.ModelAdmin):
    list_display = ("domain", "school", "is_active", "created_at")
    list_filter = ("is_active", "school")
    search_fields = ("domain", "school__name")
