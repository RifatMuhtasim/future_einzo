from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from accounts.models import Account, Role, School, SchoolDomain, SchoolPage
from accounts.modes import SchoolMode, school_feature
from students.models import Student

PASSWORD = "Demo-pass-2026"

# (slug, name, mode, address, dev domain). In development each school is the
# same portal on its own port; in production the domain is the school's own
# (e.g. www.idealschool.com) and is added in Django admin.
SCHOOLS = [
    ("sunrise-kg", "Sunrise Kindergarten", SchoolMode.KINDERGARTEN, "Dhaka", "localhost:5100"),
    ("camp-light", "Camp Light Learning Centre", SchoolMode.ROHINGYA_CAMP, "Cox's Bazar", "localhost:5101"),
    ("green-valley", "Green Valley Primary School", SchoolMode.GOVERNMENT_PRIMARY, "Sylhet", "localhost:5102"),
]


class Command(BaseCommand):
    help = "Create three demo schools with one account per role (development only)."

    def handle(self, *args, **options):
        if not settings.DEBUG:
            raise CommandError("seed_demo only runs with DEBUG=True.")
        for slug, name, mode, address, domain in SCHOOLS:
            school, _ = School.objects.get_or_create(
                slug=slug,
                defaults={
                    "name": name, "mode": mode, "address": address,
                    "is_commercial": school_feature(School(mode=mode), "default_is_commercial"),
                },
            )
            SchoolDomain.objects.get_or_create(domain=domain, defaults={"school": school})
            SchoolPage.objects.get_or_create(
                school=school,
                defaults={"content": {
                    "en": {"headline": f"Welcome to {name}", "about": "A place where every child learns.",
                           "activities": [{"title": "Drawing", "description": "Weekly art with pencils and paper."}]},
                    "bn": {"headline": f"{name}-এ স্বাগতম", "about": "যেখানে প্রতিটি শিশু শেখে।",
                           "activities": [{"title": "আঁকা", "description": "পেন্সিল ও কাগজে সাপ্তাহিক আঁকা।"}]},
                }},
            )
            accounts = {}
            for role in Role:
                email = f"{role.value}@{slug}.example"
                accounts[role], _ = Account.objects.get_or_create(
                    school=school, email=email,
                    defaults={"role": role, "full_name": f"{role.label} ({slug})", "password": ""},
                )
                if not accounts[role].password:
                    accounts[role].set_password(PASSWORD)
                    accounts[role].save()
            if not Student.objects.filter(school=school).exists():
                Student.objects.create(
                    school=school, full_name=f"Demo Child ({slug})", parent=accounts[Role.PARENT],
                    requested_class="class_1", admission_status="draft",
                )
            self.stdout.write(f"{name}: http://{domain}  (owner/admin/teacher/parent @{slug}.example)")
        self.stdout.write(self.style.SUCCESS(f"Done. Password for every demo account: {PASSWORD}"))
