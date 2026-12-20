from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import School, User


@admin.register(School)
class SchoolAdmin(admin.ModelAdmin):
    list_display = ("name", "address")
    search_fields = ("name",)


@admin.register(User)
class FutureEinzoUserAdmin(UserAdmin):
    list_display = ("username", "email", "role", "school", "is_staff")
    list_filter = ("role", "school", "is_staff")
    fieldsets = UserAdmin.fieldsets + (
        ("Future Einzo", {"fields": ("role", "school")}),
    )
