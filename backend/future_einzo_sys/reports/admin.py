from django.contrib import admin

from .models import Report


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
    list_display = ("student", "period_start", "period_end", "updated_at", "is_deleted")
    list_filter = ("is_deleted",)
