from django.contrib import admin

from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ("full_name", "school", "teacher", "grade_level", "updated_at", "is_deleted")
    list_filter = ("school", "grade_level", "is_deleted")
    search_fields = ("full_name",)
