from django.contrib import admin

from .models import AdmissionRequest, ImpersonationLog, Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = (
        "full_name", "school", "teacher", "parent", "grade_level",
        "requested_class", "admission_status", "updated_at", "is_deleted",
    )
    list_filter = ("school", "grade_level", "admission_status", "is_deleted")
    search_fields = ("full_name",)


@admin.register(AdmissionRequest)
class AdmissionRequestAdmin(admin.ModelAdmin):
    """Read-only audit trail: decisions are made through the portal so that
    decided_by/decided_at and Student.admission_status stay in step."""

    list_display = ("student", "requested_class", "status", "decided_by", "decided_at", "created_at")
    list_filter = ("status", "requested_class")
    readonly_fields = [f.name for f in AdmissionRequest._meta.fields]

    def has_add_permission(self, request):
        return False

    def has_delete_permission(self, request, obj=None):
        return False


@admin.register(ImpersonationLog)
class ImpersonationLogAdmin(admin.ModelAdmin):
    """Append-only audit log: nobody edits or deletes it from admin."""

    list_display = ("created_at", "actor", "mode", "target_student", "target_parent", "school")
    list_filter = ("school", "mode")
    readonly_fields = [f.name for f in ImpersonationLog._meta.fields]

    def has_add_permission(self, request):
        return False

    def has_change_permission(self, request, obj=None):
        return False

    def has_delete_permission(self, request, obj=None):
        return False
