from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

import io
import random

from django.core.files.base import ContentFile
from PIL import Image, ImageDraw

from accounts.images import make_thumbnail
from accounts.models import Account, Role, School, SchoolDomain, SchoolPage, SchoolPhoto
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


# Three different colours so the per-school theming is visible in development.
ACCENTS = {"sunrise-kg": "#e8590c", "camp-light": "#1d4ed8", "green-valley": "#15803d"}


def demo_content(name, accent):
    return {
        "theme": {"accent": accent},
        "grades": ["play", "nursery", "class_1", "class_2"],
        "contact": {"phone": "+880 1711-000000", "email": "hello@school.example", "map_url": "https://maps.google.com/?q=Dhaka"},
        "social": [{"network": "facebook", "url": "https://facebook.com/"}, {"network": "youtube", "url": "https://youtube.com/"}],
        "en": {
            "headline": f"Welcome to {name}",
            "tagline": "A caring place where every child learns to read, count and think, with paper and pencil.",
            "about": "A place where every child learns. Small classes, caring teachers and a calm, safe building.",
            "mission": "Every child leaves us able to read, write and count with confidence, and loving to learn.",
            "welcome": {"name": "Nasrin Akter", "role": "Head teacher",
                        "message": "Thank you for visiting. Our doors are open: come and see a lesson, meet the teachers and ask us anything."},
            "activities": [
                {"title": "Drawing", "description": "Weekly art with pencils and paper."},
                {"title": "Reading corner", "description": "Bangla and English story time every day."},
                {"title": "Numbers and play", "description": "Counting games, shapes and puzzles."},
            ],
            "stats": [{"value": "240", "label": "Students"}, {"value": "14", "label": "Teachers"},
                      {"value": "12", "label": "Years teaching"}, {"value": "1:18", "label": "Teacher to child"}],
            "notices": [
                {"title": "Admissions open for 2027", "body": "Apply online or visit the office with your child's birth certificate.", "date": "2026-12-01"},
                {"title": "Winter holiday", "body": "School is closed from 25 to 31 December.", "date": "2026-12-15"},
            ],
            "admission": {
                "intro": "Applying takes about ten minutes. You can do it from your phone.",
                "steps": ["Create a parent account on this page.", "Add your child and choose a class.",
                          "Send the admission request.", "We call you to arrange a short visit."],
                "documents": ["Birth certificate", "Two passport photos of the child", "Parent's NID"],
            },
            "faq": [
                {"question": "Does my child need a phone or tablet?", "answer": "No. Children only use paper and pencil. Teachers do the scanning."},
                {"question": "What age can my child start?", "answer": "Play group starts at 3 years old."},
                {"question": "How do I know if my child is admitted?", "answer": "Sign in to the parent portal: the status shows there, with any note from the school."},
            ],
            "address": "House 12, Road 5, Dhanmondi, Dhaka",
            "hours": "Sunday to Thursday, 8:00 am to 2:00 pm",
        },
        "bn": {
            "headline": f"{name}-এ স্বাগতম",
            "tagline": "যত্নশীল পরিবেশ, যেখানে প্রতিটি শিশু কাগজ-কলমে পড়তে, গুনতে ও ভাবতে শেখে।",
            "about": "যেখানে প্রতিটি শিশু শেখে। ছোট ক্লাস, যত্নশীল শিক্ষক আর শান্ত, নিরাপদ পরিবেশ।",
            "mission": "প্রতিটি শিশু যেন আত্মবিশ্বাসের সঙ্গে পড়তে, লিখতে ও গুনতে পারে, আর শেখাকে ভালোবাসে।",
            "welcome": {"name": "নাসরিন আক্তার", "role": "প্রধান শিক্ষক",
                        "message": "আমাদের পেজে আসার জন্য ধন্যবাদ। আমাদের দরজা খোলা: একটি ক্লাস দেখে যান, শিক্ষকদের সঙ্গে কথা বলুন।"},
            "activities": [
                {"title": "আঁকা", "description": "পেন্সিল ও কাগজে সাপ্তাহিক আঁকা।"},
                {"title": "পড়ার কোণ", "description": "প্রতিদিন বাংলা ও ইংরেজি গল্পের সময়।"},
                {"title": "সংখ্যা ও খেলা", "description": "গোনার খেলা, আকার ও ধাঁধা।"},
            ],
            "stats": [{"value": "২৪০", "label": "শিক্ষার্থী"}, {"value": "১৪", "label": "শিক্ষক"},
                      {"value": "১২", "label": "বছরের অভিজ্ঞতা"}, {"value": "১:১৮", "label": "শিক্ষক ও শিশু"}],
            "notices": [
                {"title": "২০২৭ সালের ভর্তি চলছে", "body": "অনলাইনে আবেদন করুন অথবা শিশুর জন্মসনদ নিয়ে অফিসে আসুন।", "date": "2026-12-01"},
                {"title": "শীতকালীন ছুটি", "body": "২৫ থেকে ৩১ ডিসেম্বর স্কুল বন্ধ থাকবে।", "date": "2026-12-15"},
            ],
            "admission": {
                "intro": "আবেদন করতে প্রায় দশ মিনিট লাগে। ফোন থেকেই করতে পারবেন।",
                "steps": ["এই পেজে অভিভাবক অ্যাকাউন্ট খুলুন।", "আপনার সন্তানকে যোগ করে শ্রেণি বেছে নিন।",
                          "ভর্তির আবেদন পাঠান।", "আমরা ফোন করে একটি ছোট সাক্ষাতের সময় ঠিক করব।"],
                "documents": ["জন্মসনদ", "শিশুর দুটি পাসপোর্ট সাইজ ছবি", "অভিভাবকের এনআইডি"],
            },
            "faq": [
                {"question": "আমার সন্তানের কি ফোন বা ট্যাবলেট লাগবে?", "answer": "না। শিশুরা শুধু কাগজ ও পেন্সিল ব্যবহার করে। স্ক্যান করেন শিক্ষকেরা।"},
                {"question": "কত বছর বয়সে ভর্তি করা যায়?", "answer": "প্লে গ্রুপ শুরু হয় ৩ বছর বয়সে।"},
                {"question": "ভর্তি হলো কি না কীভাবে জানব?", "answer": "অভিভাবক পোর্টালে সাইন ইন করুন: সেখানে অবস্থা ও স্কুলের মন্তব্য দেখা যাবে।"},
            ],
            "address": "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা",
            "hours": "রবিবার থেকে বৃহস্পতিবার, সকাল ৮টা থেকে দুপুর ২টা",
        },
    }


GALLERY_CAPTIONS = [
    ("Morning assembly", "সকালের সমাবেশ"), ("Art day", "আঁকার দিন"),
    ("Reading corner", "পড়ার কোণ"), ("Sports week", "খেলার সপ্তাহ"),
]


def demo_picture(seed, accent):
    """A simple generated picture (no stock photos in the repo): soft sky,
    hills and paper shapes in the school's colour."""
    rnd = random.Random(seed)
    width, height = 1200, 800
    image = Image.new("RGB", (width, height), "#fdf6e3")
    draw = ImageDraw.Draw(image)
    for y in range(height):
        shade = int(235 - 50 * y / height)
        draw.line([(0, y), (width, y)], fill=(shade, min(255, shade + 12), 255))
    colour = tuple(int(accent[i:i + 2], 16) for i in (1, 3, 5))
    for i in range(3):
        top = 480 + i * 70 + rnd.randint(-30, 30)
        draw.ellipse([-200 + i * 300, top, 900 + i * 300, top + 700], fill=tuple(min(255, c + 40 * i) for c in colour))
    draw.ellipse([880, 90, 1040, 250], fill="#f9b123")
    for _ in range(6):
        x, y, r = rnd.randint(80, 1100), rnd.randint(300, 650), rnd.randint(18, 40)
        draw.rectangle([x, y, x + r * 2, y + r * 2.6], fill="white", outline="#cfccc4", width=3)
    buffer = io.BytesIO()
    image.save(buffer, "JPEG", quality=82)
    return ContentFile(buffer.getvalue(), name="demo.jpg")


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
            page, _ = SchoolPage.objects.get_or_create(school=school, defaults={"content": {}})
            # Fill in any section the page does not have yet; never overwrite
            # what someone has already edited.
            for key, value in demo_content(name, ACCENTS[slug]).items():
                if key in ("bn", "en"):
                    block = page.content.setdefault(key, {})
                    for field, text in value.items():
                        block.setdefault(field, text)
                else:
                    page.content.setdefault(key, value)
            page.save()
            if not SchoolPhoto.objects.filter(school=school).exists():
                for position, (caption_en, caption_bn) in enumerate(GALLERY_CAPTIONS, start=1):
                    photo = SchoolPhoto(school=school, caption_en=caption_en, caption_bn=caption_bn, position=position)
                    photo.image.save("demo.jpg", demo_picture(f"{slug}{position}", ACCENTS[slug]), save=True)
                    thumbnail = make_thumbnail(photo.image)
                    if thumbnail:
                        photo.thumbnail.save(thumbnail.name, thumbnail, save=True)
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
