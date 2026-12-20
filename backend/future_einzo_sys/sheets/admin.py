from django.contrib import admin

from .models import Answer, ActivitySheet, Skill


@admin.register(Skill)
class SkillAdmin(admin.ModelAdmin):
    list_display = ("name", "subject", "updated_at", "is_deleted")
    search_fields = ("name", "subject")


@admin.register(ActivitySheet)
class ActivitySheetAdmin(admin.ModelAdmin):
    list_display = ("title", "subject", "updated_at", "is_deleted")
    search_fields = ("title",)
    filter_horizontal = ("skills",)


@admin.register(Answer)
class AnswerAdmin(admin.ModelAdmin):
    list_display = ("activity_sheet", "student", "submitted_at", "updated_at", "is_deleted")
    list_filter = ("is_deleted",)
