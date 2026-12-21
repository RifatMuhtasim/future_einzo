import io
from unittest import mock

from django.db import IntegrityError, transaction
from django.test import TestCase
from rest_framework.test import APITestCase
from rest_framework.throttling import ScopedRateThrottle

from .models import Account, AccountToken, School, SchoolDomain, SchoolPage, SchoolPhoto
from .modes import SCHOOL_MODE_FEATURES, SchoolMode, school_feature
from .testing import PASSWORD, login_as, make_account, make_school, reset_throttles


class SchoolModeTests(TestCase):
    def test_every_mode_has_a_feature_entry(self):
        """Adding a mode without its feature entry would silently fall back."""
        for mode in SchoolMode:
            self.assertIn(mode, SCHOOL_MODE_FEATURES)

    def test_billing_flag_follows_mode_not_inline_checks(self):
        kindergarten = make_school(mode=SchoolMode.KINDERGARTEN)
        camp = make_school(mode=SchoolMode.ROHINGYA_CAMP)
        self.assertTrue(school_feature(kindergarten, "billing_enabled"))
        self.assertFalse(school_feature(camp, "billing_enabled"))

    def test_unknown_mode_falls_back_to_restrictive_defaults(self):
        school = make_school()
        school.mode = "mars_colony"
        self.assertFalse(school_feature(school, "billing_enabled"))

    def test_new_school_defaults_to_commercial_kindergarten(self):
        school = School.objects.create(name="X", slug="x")
        self.assertEqual(school.mode, SchoolMode.KINDERGARTEN)
        self.assertTrue(school.is_commercial)


class AccountUniquenessTests(TestCase):
    def setUp(self):
        self.a = make_school("a")
        self.b = make_school("b")

    def test_duplicate_email_in_one_school_is_rejected_by_the_database(self):
        make_account(self.a, "parent", email="same@example.com")
        # Bypass model validation: the DB constraint itself must hold.
        with self.assertRaises(IntegrityError), transaction.atomic():
            Account.objects.bulk_create(
                [Account(school=self.a, role="parent", full_name="Dup", email="same@example.com")]
            )

    def test_duplicate_phone_in_one_school_is_rejected_by_the_database(self):
        make_account(self.a, "parent", phone="01712345678")
        with self.assertRaises(IntegrityError), transaction.atomic():
            Account.objects.bulk_create(
                [Account(school=self.a, role="parent", full_name="Dup", phone="01712345678")]
            )

    def test_same_email_and_phone_at_two_schools_are_independent_accounts(self):
        first = make_account(self.a, "parent", email="same@example.com", phone="01712345678")
        second = make_account(self.b, "parent", email="same@example.com", phone="01712345678")
        self.assertNotEqual(first.pk, second.pk)
        self.assertNotEqual(first.school_id, second.school_id)
        second.set_password("another-Password-9")
        second.save()
        first.refresh_from_db()
        self.assertTrue(first.check_password(PASSWORD))

    def test_email_uniqueness_ignores_case_and_phone_formatting(self):
        make_account(self.a, "parent", email="Parent@Example.com", phone="+880 1712-345678")
        with self.assertRaises(Exception):
            make_account(self.a, "parent", email="parent@example.COM")
        with self.assertRaises(Exception):
            make_account(self.a, "parent", phone="01712345678")

    def test_accounts_without_email_do_not_collide_with_each_other(self):
        make_account(self.a, "parent", phone="01711111111")
        make_account(self.a, "parent", phone="01722222222")  # both have NULL email

    def test_account_needs_email_or_phone(self):
        with self.assertRaises(IntegrityError), transaction.atomic():
            Account.objects.bulk_create([Account(school=self.a, role="parent", full_name="No ID")])

    def test_password_is_hashed_not_stored_in_plaintext(self):
        account = make_account(self.a, "parent")
        self.assertNotIn(PASSWORD, account.password)
        self.assertTrue(account.password.startswith(("pbkdf2_", "argon2", "bcrypt", "scrypt")))


class AuthEndpointTests(APITestCase):
    def setUp(self):
        reset_throttles()
        self.a = make_school("school-a")
        self.b = make_school("school-b")

    def _login(self, school, identifier, password=PASSWORD):
        return self.client.post(
            "/api/auth/login/",
            {"school": school.slug, "identifier": identifier, "password": password},
            format="json",
        )

    def _signup(self, school, **extra):
        body = {"school": school.slug, "full_name": "New Parent", "password": PASSWORD, **extra}
        return self.client.post("/api/auth/signup/", body, format="json")

    # --- login -----------------------------------------------------------
    def test_login_by_email_and_by_phone(self):
        make_account(self.a, "parent", email="p@example.com", phone="01712345678")
        by_email = self._login(self.a, "P@Example.com")
        by_phone = self._login(self.a, "+8801712345678")
        self.assertEqual(by_email.status_code, 200)
        self.assertEqual(by_phone.status_code, 200)
        self.assertIn("token", by_email.data)

    def test_login_with_correct_credentials_at_the_wrong_school_fails(self):
        make_account(self.a, "parent", email="p@example.com")
        response = self._login(self.b, "p@example.com")
        self.assertEqual(response.status_code, 401)
        self.assertNotIn("token", response.data)

    def test_same_email_at_two_schools_logs_into_each_separately(self):
        first = make_account(self.a, "parent", email="same@example.com", password="Password-for-A-1")
        second = make_account(self.b, "teacher", email="same@example.com", password="Password-for-B-2")
        self.assertEqual(self._login(self.a, "same@example.com", "Password-for-A-1").data["account"]["id"], str(first.pk))
        self.assertEqual(self._login(self.b, "same@example.com", "Password-for-B-2").data["account"]["id"], str(second.pk))
        # A's password does not open B's account.
        self.assertEqual(self._login(self.b, "same@example.com", "Password-for-A-1").status_code, 401)

    def test_failures_are_indistinguishable(self):
        make_account(self.a, "parent", email="p@example.com")
        wrong_password = self._login(self.a, "p@example.com", "wrong-password")
        unknown_user = self._login(self.a, "nobody@example.com")
        unknown_school = self.client.post(
            "/api/auth/login/",
            {"school": "no-such-school", "identifier": "p@example.com", "password": PASSWORD},
            format="json",
        )
        self.assertEqual(
            {wrong_password.status_code, unknown_user.status_code, unknown_school.status_code}, {401}
        )
        self.assertEqual(wrong_password.data, unknown_user.data)
        self.assertEqual(wrong_password.data, unknown_school.data)

    def test_inactive_account_and_inactive_school_cannot_log_in(self):
        account = make_account(self.a, "parent", email="p@example.com")
        Account.objects.filter(pk=account.pk).update(is_active=False)
        self.assertEqual(self._login(self.a, "p@example.com").status_code, 401)
        Account.objects.filter(pk=account.pk).update(is_active=True)
        School.objects.filter(pk=self.a.pk).update(is_active=False)
        self.assertEqual(self._login(self.a, "p@example.com").status_code, 401)

    def test_login_is_rate_limited(self):
        with mock.patch.object(ScopedRateThrottle, "THROTTLE_RATES", {"auth": "3/min", "signup": "10/min"}):
            codes = [self._login(self.a, "x@example.com").status_code for _ in range(5)]
        self.assertEqual(codes[:3], [401, 401, 401])
        self.assertEqual(codes[3:], [429, 429])

    # --- tokens ----------------------------------------------------------
    def test_me_returns_the_account_and_logout_revokes_the_token(self):
        make_account(self.a, "parent", email="p@example.com")
        token = self._login(self.a, "p@example.com").data["token"]
        self.client.credentials(HTTP_AUTHORIZATION=f"Token {token}")
        me = self.client.get("/api/auth/me/")
        self.assertEqual(me.status_code, 200)
        self.assertEqual(me.data["school"]["slug"], "school-a")
        self.assertNotIn("is_commercial", me.data["school"])
        self.assertEqual(self.client.post("/api/auth/logout/").status_code, 204)
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)

    def test_expired_token_is_refused(self):
        account = make_account(self.a, "parent")
        key = login_as(self.client, account)
        AccountToken.objects.update(expires_at=account.created_at)
        self.assertEqual(self.client.get("/api/auth/me/").status_code, 401)
        self.assertTrue(key)

    def test_token_is_not_stored_in_plaintext(self):
        account = make_account(self.a, "parent")
        key = login_as(self.client, account)
        self.assertFalse(AccountToken.objects.filter(key_hash=key).exists())

    # --- signup ----------------------------------------------------------
    def test_signup_creates_a_parent_and_returns_a_token(self):
        response = self._signup(self.a, email="new@example.com")
        self.assertEqual(response.status_code, 201)
        account = Account.objects.get(email="new@example.com")
        self.assertEqual(account.role, "parent")
        self.assertEqual(account.school_id, self.a.pk)
        self.assertIn("token", response.data)

    def test_signup_cannot_choose_a_privileged_role(self):
        response = self._signup(self.a, email="sneaky@example.com", role="owner")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Account.objects.get(email="sneaky@example.com").role, "parent")

    def test_signup_duplicate_email_in_the_same_school_is_rejected(self):
        self.assertEqual(self._signup(self.a, email="dup@example.com").status_code, 201)
        response = self._signup(self.a, email="DUP@example.com")
        self.assertEqual(response.status_code, 400)
        self.assertIn("email", response.data)
        self.assertEqual(Account.objects.filter(email="dup@example.com").count(), 1)

    def test_signup_same_email_at_another_school_succeeds(self):
        self.assertEqual(self._signup(self.a, email="same@example.com").status_code, 201)
        self.assertEqual(self._signup(self.b, email="same@example.com").status_code, 201)
        accounts = Account.objects.filter(email="same@example.com")
        self.assertEqual(accounts.count(), 2)
        self.assertEqual({a.school_id for a in accounts}, {self.a.pk, self.b.pk})

    def test_signup_duplicate_phone_in_same_school_rejected_across_formats(self):
        self.assertEqual(self._signup(self.a, phone="01712345678").status_code, 201)
        response = self._signup(self.a, phone="+880 1712 345678")
        self.assertEqual(response.status_code, 400)
        self.assertIn("phone", response.data)

    def test_signup_requires_email_or_phone_and_a_known_school(self):
        self.assertEqual(self._signup(self.a).status_code, 400)
        body = {"school": "nope", "full_name": "X", "password": PASSWORD, "email": "x@example.com"}
        self.assertEqual(self.client.post("/api/auth/signup/", body, format="json").status_code, 400)

    def test_signup_enforces_password_rules(self):
        response = self._signup(self.a, email="weak@example.com", password="123")
        self.assertEqual(response.status_code, 400)
        self.assertIn("password", response.data)

    # --- admin creates parent -------------------------------------------
    def test_admin_creates_a_parent_in_their_own_school_with_a_one_time_password(self):
        admin = make_account(self.a, "admin")
        login_as(self.client, admin)
        response = self.client.post(
            "/api/admin/parents/", {"full_name": "Rina Begum", "phone": "01811111111"}, format="json"
        )
        self.assertEqual(response.status_code, 201)
        password = response.data["temporary_password"]
        parent = Account.objects.get(pk=response.data["id"])
        self.assertEqual(parent.school_id, self.a.pk)
        self.assertEqual(parent.role, "parent")
        self.assertTrue(parent.check_password(password))
        self.client.credentials()
        self.assertEqual(self._login(self.a, "01811111111", password).status_code, 200)

    def test_admin_cannot_create_a_parent_in_another_school(self):
        admin = make_account(self.a, "admin")
        login_as(self.client, admin)
        response = self.client.post(
            "/api/admin/parents/",
            {"full_name": "Sneaky", "email": "s@example.com", "school": self.b.pk},
            format="json",
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(Account.objects.get(email="s@example.com").school_id, self.a.pk)
        self.assertFalse(Account.objects.filter(school=self.b).exists())

    def test_admin_parent_list_is_limited_to_own_school(self):
        make_account(self.a, "parent", full_name="Mine")
        make_account(self.b, "parent", full_name="Theirs")
        login_as(self.client, make_account(self.a, "owner"))
        names = [p["full_name"] for p in self.client.get("/api/admin/parents/").data]
        self.assertEqual(names, ["Mine"])

    def test_admin_parent_duplicate_in_school_is_rejected(self):
        make_account(self.a, "parent", email="taken@example.com")
        login_as(self.client, make_account(self.a, "admin"))
        response = self.client.post(
            "/api/admin/parents/", {"full_name": "Dup", "email": "taken@example.com"}, format="json"
        )
        self.assertEqual(response.status_code, 400)

    def test_teacher_and_parent_cannot_use_admin_parent_endpoint(self):
        for role in ("teacher", "parent"):
            login_as(self.client, make_account(self.a, role))
            for method in (self.client.get, self.client.post):
                self.assertEqual(method("/api/admin/parents/").status_code, 403, role)

    def test_anonymous_cannot_use_admin_parent_endpoint(self):
        self.assertEqual(self.client.get("/api/admin/parents/").status_code, 401)


class SchoolPageTests(APITestCase):
    def setUp(self):
        reset_throttles()
        self.a = make_school("alpha", name="Alpha Kindergarten", mode=SchoolMode.KINDERGARTEN, is_commercial=True)
        self.b = make_school("beta", name="Beta Primary", mode=SchoolMode.GOVERNMENT_PRIMARY, is_commercial=False)
        self.owner_a = make_account(self.a, "owner")
        self.owner_b = make_account(self.b, "owner")
        SchoolPage.objects.create(school=self.a, content={"en": {"headline": "Alpha headline"}, "bn": {"headline": "আলফা"}})
        SchoolPage.objects.create(school=self.b, content={"en": {"headline": "Beta headline"}})

    def public(self, slug):
        return self.client.get(f"/api/public/schools/{slug}/page/")

    def test_public_page_needs_no_token(self):
        response = self.public("alpha")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["school"]["name"], "Alpha Kindergarten")
        self.assertEqual(response.data["content"]["bn"]["headline"], "আলফা")

    def test_a_bad_token_in_the_header_does_not_break_or_change_the_public_page(self):
        self.client.credentials(HTTP_AUTHORIZATION="Token garbage")
        self.assertEqual(self.public("alpha").status_code, 200)

    def test_each_slug_serves_only_its_own_school(self):
        alpha, beta = self.public("alpha").data, self.public("beta").data
        self.assertEqual(alpha["content"]["en"]["headline"], "Alpha headline")
        self.assertEqual(beta["content"]["en"]["headline"], "Beta headline")
        self.assertNotIn("Beta", str(alpha))
        self.assertNotIn("Alpha", str(beta))
        # Being logged in at A changes nothing about what /beta/ returns.
        login_as(self.client, self.owner_a)
        self.assertEqual(self.public("beta").data["content"]["en"]["headline"], "Beta headline")

    def test_public_page_exposes_nothing_internal(self):
        body = self.public("alpha").data
        self.assertEqual(set(body), {"school", "domain", "logo", "cover_photo", "content", "gallery"})
        self.assertEqual(set(body["school"]), {"name", "slug", "mode", "address"})

    def test_unknown_and_inactive_schools_are_404(self):
        self.assertEqual(self.public("nope").status_code, 404)
        School.objects.filter(pk=self.b.pk).update(is_active=False)
        self.assertEqual(self.public("beta").status_code, 404)

    def test_school_without_a_page_still_renders_with_empty_content(self):
        make_school("blank", name="Blank School")
        body = self.public("blank").data
        self.assertEqual(body["content"], {})
        self.assertEqual(body["school"]["name"], "Blank School")

    def test_public_endpoint_is_read_only(self):
        for method in (self.client.post, self.client.put, self.client.patch, self.client.delete):
            self.assertEqual(method("/api/public/schools/alpha/page/", {}, format="json").status_code, 405)

    def test_owner_and_admin_can_edit_their_own_page(self):
        for account in (self.owner_a, make_account(self.a, "admin")):
            login_as(self.client, account)
            content = {"en": {"headline": f"By {account.role}", "activities": [{"title": "Art", "description": "Drawing"}]}}
            response = self.client.patch("/api/admin/school-page/", {"content": content}, format="json")
            self.assertEqual(response.status_code, 200, response.data)
            self.assertEqual(self.public("alpha").data["content"]["en"]["headline"], f"By {account.role}")

    def test_editing_never_touches_another_schools_page(self):
        login_as(self.client, self.owner_a)
        self.client.patch(
            "/api/admin/school-page/", {"content": {"en": {"headline": "Changed"}}, "school": self.b.pk}, format="json"
        )
        self.assertEqual(self.public("beta").data["content"]["en"]["headline"], "Beta headline")

    def test_teachers_and_parents_cannot_edit(self):
        for role in ("teacher", "parent"):
            login_as(self.client, make_account(self.a, role))
            self.assertEqual(self.client.get("/api/admin/school-page/").status_code, 403)
            self.assertEqual(self.client.patch("/api/admin/school-page/", {"content": {}}, format="json").status_code, 403)
        self.client.credentials()
        self.assertEqual(self.client.get("/api/admin/school-page/").status_code, 401)

    def test_content_is_validated(self):
        login_as(self.client, self.owner_a)
        bad = [
            {"fr": {"headline": "x"}},                        # unsupported language
            {"en": {"headline": "x" * 201}},                  # too long
            {"en": {"onclick": "alert(1)"}},                  # unknown field
            {"en": {"activities": [{"title": "a", "url": "x"}]}},
            {"en": {"activities": [{"title": "a"}] * 13}},    # too many
            {"en": {"headline": 5}},
            ["not", "an", "object"],
        ]
        for content in bad:
            response = self.client.patch("/api/admin/school-page/", {"content": content}, format="json")
            self.assertEqual(response.status_code, 400, content)

    def test_logo_and_cover_upload_through_multipart(self):
        import tempfile
        from django.core.files.uploadedfile import SimpleUploadedFile
        from django.test import override_settings
        from students.tests import png_bytes

        login_as(self.client, self.owner_a)
        with override_settings(MEDIA_ROOT=tempfile.mkdtemp()):
            response = self.client.patch(
                "/api/admin/school-page/",
                {"logo": SimpleUploadedFile("logo.png", png_bytes(), "image/png"),
                 "cover_photo": SimpleUploadedFile("cover.png", png_bytes(), "image/png"),
                 "content": '{"en": {"headline": "With images"}}'},
                format="multipart",
            )
            self.assertEqual(response.status_code, 200, response.data)
            public = self.public("alpha").data
            self.assertTrue(public["logo"].startswith("http"))
            self.assertTrue(public["cover_photo"].endswith(".png"))
            bad = self.client.patch(
                "/api/admin/school-page/",
                {"logo": SimpleUploadedFile("logo.png", b"nope", "image/png")}, format="multipart",
            )
            self.assertEqual(bad.status_code, 400)


FULL_PAGE = {
    "theme": {"accent": "#1d4ed8"},
    "grades": ["play", "nursery", "class_1"],
    "contact": {"phone": "+880 1711-000000", "email": "hello@alpha.example", "map_url": "https://maps.example/alpha"},
    "social": [{"network": "facebook", "url": "https://facebook.com/alpha"}],
    "en": {
        "headline": "Alpha", "tagline": "Learning with pencils", "about": "About", "mission": "Mission",
        "welcome": {"name": "Ms Rahman", "role": "Principal", "message": "Welcome!"},
        "activities": [{"title": "Art", "description": "Drawing"}],
        "learning": "We print, children write, teachers scan.",
        "stats": [{"value": "350+", "label": "Students"}],
        "notices": [{"title": "Admission open", "body": "Apply now", "date": "2027-01-10"}, {"title": "No date"}],
        "admission": {"intro": "How to join", "steps": ["Create an account"], "documents": ["Birth certificate"]},
        "faq": [{"question": "Fees?", "answer": "Ask the office."}],
        "address": "Road 1, Dhaka", "hours": "Sun-Thu 8am-2pm",
    },
    "bn": {"headline": "আলফা", "faq": [{"question": "বেতন?", "answer": "অফিসে জিজ্ঞাসা করুন।"}]},
}


class SchoolPageSectionsTests(APITestCase):
    """The optional homepage sections: every key is optional, old pages still
    validate, and links can only be http(s)."""

    def setUp(self):
        reset_throttles()
        self.school = make_school("alpha", name="Alpha Kindergarten")
        login_as(self.client, make_account(self.school, "owner"))

    def save(self, content):
        return self.client.patch("/api/admin/school-page/", {"content": content}, format="json")

    def test_a_page_with_every_section_saves_and_is_public(self):
        response = self.save(FULL_PAGE)
        self.assertEqual(response.status_code, 200, response.data)
        public = self.client.get("/api/public/schools/alpha/page/").data
        self.assertEqual(public["content"], FULL_PAGE)

    def test_pages_saved_before_the_new_sections_still_validate(self):
        old = {"en": {"headline": "Old", "about": "Text", "activities": [{"title": "Art", "description": "x"}]},
               "bn": {"headline": "পুরনো"}}
        self.assertEqual(self.save(old).status_code, 200)
        self.assertEqual(self.save({}).status_code, 200)
        self.assertEqual(self.save({"en": {}}).status_code, 200)

    def test_an_empty_accent_means_the_default(self):
        self.assertEqual(self.save({"theme": {"accent": ""}}).status_code, 200)
        self.assertEqual(self.save({"theme": {}}).status_code, 200)

    def test_bad_sections_are_rejected(self):
        bad = [
            {"theme": {"accent": "red"}},
            {"theme": {"accent": "#12345"}},
            {"theme": {"accent": "#0f766e", "font": "Comic Sans"}},
            {"grades": ["class_9"]},
            {"grades": ["play", "play"]},
            {"grades": "play"},
            {"contact": {"map_url": "javascript:alert(1)"}},
            {"contact": {"email": "not-an-email"}},
            {"contact": {"phone": "<script>"}},
            {"contact": {"fax": "123"}},
            {"social": [{"network": "myspace", "url": "https://myspace.com/a"}]},
            {"social": [{"network": "facebook", "url": "javascript:alert(1)"}]},
            {"social": [{"network": "facebook"}]},
            {"en": {"notices": [{"title": "x", "date": "tomorrow"}]}},
            {"en": {"notices": [{"title": "x", "html": "<b>"}]}},
            {"en": {"stats": [{"value": "1", "label": "x"}] * 7}},
            {"en": {"welcome": {"name": "x", "photo": "y"}}},
            {"en": {"welcome": "text"}},
            {"en": {"admission": {"steps": "one"}}},
            {"en": {"admission": {"steps": ["x" * 301]}}},
            {"en": {"faq": [{"question": 1, "answer": "x"}]}},
            {"en": {"tagline": "x" * 301}},
            {"layout": "fancy"},
        ]
        for content in bad:
            self.assertEqual(self.save(content).status_code, 400, content)


class SchoolGalleryTests(APITestCase):
    def setUp(self):
        import tempfile
        from django.test import override_settings

        reset_throttles()
        media = override_settings(MEDIA_ROOT=tempfile.mkdtemp())
        media.enable()
        self.addCleanup(media.disable)
        self.a = make_school("alpha", name="Alpha")
        self.b = make_school("beta", name="Beta")
        self.owner_a = make_account(self.a, "owner")
        self.owner_b = make_account(self.b, "owner")

    def upload(self, data=None, **extra):
        from django.core.files.uploadedfile import SimpleUploadedFile
        from students.tests import png_bytes

        body = {"image": SimpleUploadedFile("class.png", data or png_bytes((1200, 900)), "image/png"), **extra}
        return self.client.post("/api/admin/school-page/photos/", body, format="multipart")

    def test_upload_makes_a_thumbnail_and_appears_on_the_public_page(self):
        login_as(self.client, self.owner_a)
        response = self.upload(caption_en="Art day", caption_bn="আঁকার দিন")
        self.assertEqual(response.status_code, 201, response.data)
        self.assertEqual((response.data["width"], response.data["height"]), (1200, 900))
        self.assertTrue(response.data["thumbnail"].endswith(".webp"))
        photo = SchoolPhoto.objects.get()
        self.assertLessEqual(max(photo.thumbnail.width, photo.thumbnail.height), 800)

        gallery = self.client.get("/api/public/schools/alpha/page/").data["gallery"]
        self.assertEqual(len(gallery), 1)
        self.assertEqual(gallery[0]["caption"], {"bn": "আঁকার দিন", "en": "Art day"})
        self.assertEqual((gallery[0]["width"], gallery[0]["height"]), (1200, 900))
        self.assertTrue(gallery[0]["thumbnail"].startswith("http"))
        self.assertEqual(self.client.get("/api/public/schools/beta/page/").data["gallery"], [])

    def test_uploads_keep_the_image_rules(self):
        from django.test import override_settings

        login_as(self.client, self.owner_a)
        self.assertEqual(self.upload(data=b"not an image").status_code, 400)
        with override_settings(MAX_IMAGE_UPLOAD_BYTES=10):
            self.assertEqual(self.upload().status_code, 400)
        self.assertFalse(SchoolPhoto.objects.exists())

    def test_new_photos_go_last(self):
        login_as(self.client, self.owner_a)
        first, second = self.upload().data, self.upload().data
        self.assertLess(first["position"], second["position"])

    def test_the_gallery_has_a_limit(self):
        from unittest import mock

        login_as(self.client, self.owner_a)
        with mock.patch.object(SchoolPhoto, "MAX_PER_SCHOOL", 1):
            self.assertEqual(self.upload().status_code, 201)
            self.assertEqual(self.upload().status_code, 400)

    def test_captions_and_order_change_but_not_the_image(self):
        login_as(self.client, self.owner_a)
        photo = self.upload().data
        url = f"/api/admin/school-page/photos/{photo['id']}/"
        response = self.client.patch(url, {"caption_en": "Sports", "position": 9}, format="json")
        self.assertEqual(response.status_code, 200, response.data)
        self.assertEqual((response.data["caption_en"], response.data["position"]), ("Sports", 9))
        self.assertEqual(response.data["image"], photo["image"])

    def test_delete_removes_the_photo_and_its_files(self):
        login_as(self.client, self.owner_a)
        self.upload()
        photo = SchoolPhoto.objects.get()
        image_path, thumb_path = photo.image.path, photo.thumbnail.path
        response = self.client.delete(f"/api/admin/school-page/photos/{photo.pk}/")
        self.assertEqual(response.status_code, 204)
        self.assertFalse(SchoolPhoto.objects.exists())
        import os
        self.assertFalse(os.path.exists(image_path) or os.path.exists(thumb_path))

    def test_another_schools_photo_is_not_reachable(self):
        login_as(self.client, self.owner_b)
        theirs = self.upload().data["id"]
        login_as(self.client, self.owner_a)
        url = f"/api/admin/school-page/photos/{theirs}/"
        self.assertEqual(self.client.get(url).status_code, 404)
        self.assertEqual(self.client.patch(url, {"caption_en": "x"}, format="json").status_code, 404)
        self.assertEqual(self.client.delete(url).status_code, 404)
        self.assertEqual(self.client.get("/api/admin/school-page/photos/").data, [])
        self.assertTrue(SchoolPhoto.objects.filter(pk=theirs).exists())

    def test_only_owner_and_admin_manage_the_gallery(self):
        for role in ("teacher", "parent"):
            login_as(self.client, make_account(self.a, role))
            self.assertEqual(self.client.get("/api/admin/school-page/photos/").status_code, 403)
            self.assertEqual(self.upload().status_code, 403)
        login_as(self.client, make_account(self.a, "admin"))
        self.assertEqual(self.upload().status_code, 201)
        self.client.credentials()
        self.assertEqual(self.client.get("/api/admin/school-page/photos/").status_code, 401)


class OwnProfileTests(APITestCase):
    def setUp(self):
        reset_throttles()
        self.school = make_school("own")
        self.account = make_account(self.school, "teacher", full_name="Old Name", email="t@example.com")
        login_as(self.client, self.account)

    def test_user_can_change_their_name_but_not_role_school_or_login_identifiers(self):
        other = make_school("other")
        response = self.client.patch(
            "/api/auth/me/",
            {"full_name": "New Name", "role": "owner", "school": other.pk, "email": "x@example.com"},
            format="json",
        )
        self.assertEqual(response.status_code, 200)
        self.account.refresh_from_db()
        self.assertEqual(
            (self.account.full_name, self.account.role, self.account.school_id, self.account.email),
            ("New Name", "teacher", self.school.pk, "t@example.com"),
        )

    def test_user_can_upload_their_own_photo(self):
        import tempfile
        from django.core.files.uploadedfile import SimpleUploadedFile
        from django.test import override_settings
        from students.tests import png_bytes

        with override_settings(MEDIA_ROOT=tempfile.mkdtemp()):
            response = self.client.patch(
                "/api/auth/me/",
                {"photo": SimpleUploadedFile("me.png", png_bytes(), "image/png")},
                format="multipart",
            )
        self.assertEqual(response.status_code, 200, response.data)
        self.assertTrue(response.data["photo"])


class ReviewRegressionTests(APITestCase):
    """Bugs found in review: each of these failed before it was fixed."""

    def setUp(self):
        reset_throttles()
        self.school = make_school("review")

    def _photo(self):
        import tempfile
        from django.core.files.uploadedfile import SimpleUploadedFile
        from students.tests import png_bytes
        return tempfile.mkdtemp(), SimpleUploadedFile("me.png", png_bytes(), "image/png")

    def test_photo_urls_in_auth_and_parent_list_responses_are_absolute(self):
        from django.test import override_settings
        account = make_account(self.school, "owner", email="o@example.com")
        media, photo = self._photo()
        with override_settings(MEDIA_ROOT=media):
            login_as(self.client, account)
            self.client.patch("/api/auth/me/", {"photo": photo}, format="multipart")
            self.client.credentials()
            login = self.client.post(
                "/api/auth/login/",
                {"school": "review", "identifier": "o@example.com", "password": PASSWORD}, format="json",
            )
        self.assertTrue(login.data["account"]["photo"].startswith("http"), login.data["account"]["photo"])

    def test_parent_list_photo_is_absolute(self):
        from django.test import override_settings
        owner = make_account(self.school, "owner")
        parent = make_account(self.school, "parent")
        media, photo = self._photo()
        with override_settings(MEDIA_ROOT=media):
            login_as(self.client, parent)
            self.client.patch("/api/auth/me/", {"photo": photo}, format="multipart")
            login_as(self.client, owner)
            rows = self.client.get("/api/admin/parents/").data
        self.assertTrue(rows[0]["photo"].startswith("http"), rows[0]["photo"])


class AdminSiteTests(TestCase):
    """Django admin is how platform operators create schools and first owners."""

    def setUp(self):
        from .models import User
        User.objects.create_superuser("root", "root@example.com", "Root-pass-12345")
        self.client.login(username="root", password="Root-pass-12345")
        self.school = make_school("admin-school")

    def test_every_registered_admin_page_renders(self):
        from django.contrib import admin
        for model in admin.site._registry:
            base = f"/admin/{model._meta.app_label}/{model._meta.model_name}/"
            self.assertEqual(self.client.get(base).status_code, 200, base)

    def _add(self, **extra):
        body = {"school": self.school.pk, "role": "teacher", "full_name": "Admin Made",
                "phone": "01712345678", "is_active": "on", **extra}
        return self.client.post("/admin/accounts/account/add/", body)

    def test_account_cannot_be_created_in_admin_without_a_password(self):
        response = self._add()
        self.assertEqual(response.status_code, 200)  # form re-shown with an error
        self.assertFalse(Account.objects.filter(phone="01712345678").exists())

    def test_account_created_in_admin_gets_a_hashed_password(self):
        self.assertEqual(self._add(new_password="Admin-made-pw-1").status_code, 302)
        account = Account.objects.get(phone="01712345678")
        self.assertTrue(account.check_password("Admin-made-pw-1"))
        self.assertIsNone(account.email)


class DomainNormalizationTests(TestCase):
    def test_reduces_what_people_type_to_a_bare_host(self):
        from .domains import normalize_domain
        cases = {
            "www.idealschool.com": "www.idealschool.com",
            "https://WWW.IdealSchool.com/about?x=1": "www.idealschool.com",
            "  idealschool.com.  ": "idealschool.com",
            "http://idealschool.com:80/": "idealschool.com",
            "localhost:5100": "localhost:5100",
            "http://localhost:5101/app": "localhost:5101",
        }
        for raw, expected in cases.items():
            self.assertEqual(normalize_domain(raw), expected, raw)

    def test_rejects_things_that_are_not_a_host(self):
        from django.core.exceptions import ValidationError
        from .domains import normalize_domain
        for raw in ("", "   ", "not a domain", "user@evil.com", "a..b.com", "-bad.com", "[::1]", "ex ample.com", "x" * 300):
            with self.assertRaises(ValidationError, msg=raw):
                normalize_domain(raw)


class SchoolDomainTests(APITestCase):
    def setUp(self):
        reset_throttles()
        self.a = make_school("ideal", name="Ideal School")
        self.b = make_school("bright", name="Bright School")
        self.c = make_school("green", name="Green School")
        SchoolDomain.objects.create(school=self.a, domain="www.idealschool.com")
        SchoolDomain.objects.create(school=self.a, domain="localhost:5100")
        SchoolDomain.objects.create(school=self.b, domain="localhost:5101")

    def resolve(self, host, key="host"):
        return self.client.get("/api/public/resolve-domain/", {key: host})

    # --- storage --------------------------------------------------------
    def test_domain_is_normalised_on_save_and_unique_across_schools(self):
        row = SchoolDomain.objects.create(school=self.c, domain="HTTPS://Green.Example.org/")
        self.assertEqual(row.domain, "green.example.org")
        with self.assertRaises(Exception):
            SchoolDomain.objects.create(school=self.b, domain="green.example.org")

    def test_www_twin_may_not_belong_to_a_different_school(self):
        from django.core.exceptions import ValidationError
        clash = SchoolDomain(school=self.b, domain="idealschool.com")  # twin of A's www.
        with self.assertRaises(ValidationError):
            clash.full_clean()
        SchoolDomain(school=self.a, domain="idealschool.com").full_clean()  # same school is fine

    # --- resolving ------------------------------------------------------
    def test_each_port_resolves_to_its_own_school(self):
        self.assertEqual(self.resolve("localhost:5100").data["school"]["slug"], "ideal")
        self.assertEqual(self.resolve("localhost:5101").data["school"]["slug"], "bright")

    def test_unregistered_port_and_unknown_host_are_404(self):
        for host in ("localhost:5102", "localhost", "evil.com", "", "not a host"):
            self.assertEqual(self.resolve(host).status_code, 404, host)

    def test_apex_and_www_reach_the_same_school_whichever_was_registered(self):
        self.assertEqual(self.resolve("idealschool.com").data["school"]["slug"], "ideal")
        self.assertEqual(self.resolve("WWW.IDEALSCHOOL.COM").data["school"]["slug"], "ideal")
        SchoolDomain.objects.create(school=self.c, domain="greenschool.org")
        self.assertEqual(self.resolve("www.greenschool.org").data["school"]["slug"], "green")

    def test_inactive_domain_or_school_does_not_resolve(self):
        SchoolDomain.objects.filter(domain="localhost:5101").update(is_active=False)
        self.assertEqual(self.resolve("localhost:5101").status_code, 404)
        School.objects.filter(pk=self.a.pk).update(is_active=False)
        self.assertEqual(self.resolve("localhost:5100").status_code, 404)

    def test_resolver_is_public_and_exposes_only_public_fields(self):
        response = self.resolve("localhost:5100")  # no credentials set
        self.assertEqual(response.status_code, 200)
        self.assertEqual(set(response.data["school"]), {"id", "name", "slug", "mode"})

    def test_domain_param_works_for_on_demand_tls_checks(self):
        self.assertEqual(self.resolve("www.idealschool.com", key="domain").status_code, 200)
        self.assertEqual(self.resolve("unregistered.com", key="domain").status_code, 404)

    def test_the_page_editor_lists_the_schools_active_domains_read_only(self):
        owner = make_account(self.a, "owner")
        login_as(self.client, owner)
        body = self.client.get("/api/admin/school-page/").data
        self.assertEqual(sorted(body["domains"]), ["localhost:5100", "www.idealschool.com"])
        self.client.patch("/api/admin/school-page/", {"domains": ["evil.com"]}, format="json")
        self.assertEqual(SchoolDomain.objects.filter(domain="evil.com").count(), 0)

    # --- CORS -----------------------------------------------------------
    def test_registered_school_domains_are_allowed_origins_and_others_are_not(self):
        url = "/api/auth/me/"  # not one of the open public lookups
        ok = self.client.get(url, HTTP_ORIGIN="https://www.idealschool.com")
        self.assertEqual(ok.headers.get("Access-Control-Allow-Origin"), "https://www.idealschool.com")
        dev = self.client.get(url, HTTP_ORIGIN="http://localhost:5101")
        self.assertEqual(dev.headers.get("Access-Control-Allow-Origin"), "http://localhost:5101")
        bad = self.client.get(url, HTTP_ORIGIN="https://evil.example")
        self.assertNotIn("Access-Control-Allow-Origin", bad.headers)
        unregistered_port = self.client.get(url, HTTP_ORIGIN="http://localhost:5102")
        self.assertNotIn("Access-Control-Allow-Origin", unregistered_port.headers)

    def test_preflight_from_a_school_domain_succeeds(self):
        response = self.client.options(
            "/api/auth/login/", HTTP_ORIGIN="http://localhost:5100",
            HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
            HTTP_ACCESS_CONTROL_REQUEST_HEADERS="authorization,content-type",
        )
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers["Access-Control-Allow-Origin"], "http://localhost:5100")

    # --- sign-in is bound to the domain it happens on -------------------
    def _login(self, school_slug, origin=None, identifier="p@example.com"):
        extra = {"HTTP_ORIGIN": origin} if origin else {}
        return self.client.post(
            "/api/auth/login/", {"school": school_slug, "identifier": identifier, "password": PASSWORD},
            format="json", **extra,
        )

    def test_a_school_domain_can_only_sign_in_to_its_own_school(self):
        make_account(self.a, "parent", email="p@example.com")
        make_account(self.b, "parent", email="p@example.com")
        self.assertEqual(self._login("ideal", origin="http://localhost:5100").status_code, 200)
        wrong = self._login("bright", origin="http://localhost:5100")  # A's page, B's slug
        self.assertEqual(wrong.status_code, 400)
        self.assertNotIn("token", wrong.data)

    def test_signup_on_a_school_domain_is_bound_to_that_school_too(self):
        body = {"school": "bright", "full_name": "X", "email": "x@example.com", "password": PASSWORD}
        response = self.client.post("/api/auth/signup/", body, format="json", HTTP_ORIGIN="http://localhost:5100")
        self.assertEqual(response.status_code, 400)
        self.assertFalse(Account.objects.filter(email="x@example.com").exists())

    def test_unregistered_origins_and_non_browser_clients_are_not_restricted(self):
        make_account(self.a, "parent", email="p@example.com")
        self.assertEqual(self._login("ideal").status_code, 200)  # no Origin header
        self.assertEqual(self._login("ideal", origin="http://localhost:5174").status_code, 200)  # shared host


class SeedDemoTests(TestCase):
    def test_seed_registers_one_dev_port_per_school_and_is_repeatable(self):
        from django.core.management import call_command
        from django.test import override_settings
        with override_settings(DEBUG=True):
            call_command("seed_demo", stdout=io.StringIO())
            call_command("seed_demo", stdout=io.StringIO())  # idempotent
        domains = dict(SchoolDomain.objects.values_list("domain", "school__slug"))
        self.assertEqual(
            domains,
            {"localhost:5100": "sunrise-kg", "localhost:5101": "camp-light", "localhost:5102": "green-valley"},
        )


class DynamicCorsForSchoolDomainsTests(APITestCase):
    """Any domain in the database is allowed; nothing is listed in settings."""

    ORIGINS = {
        "ideal": ["www.idealschool.com"],
        "sunrise-kg": ["www.sunrise-kg.com"],
        "abcd": ["www.abcd.com"],
    }

    def setUp(self):
        reset_throttles()
        for slug, domains in self.ORIGINS.items():
            school = make_school(slug)
            for domain in domains:
                SchoolDomain.objects.create(school=school, domain=domain)

    def allowed(self, origin, path="/api/auth/me/"):  # a closed endpoint: only registered origins pass
        return self.client.get(path, HTTP_ORIGIN=origin).headers.get("Access-Control-Allow-Origin")

    def test_every_registered_domain_is_allowed_over_https_and_http_and_apex(self):
        for domains in self.ORIGINS.values():
            for domain in domains:
                apex = domain[4:]
                for origin in (f"https://{domain}", f"http://{domain}", f"https://{apex}"):
                    self.assertEqual(self.allowed(origin), origin, origin)

    def test_preflight_allows_the_methods_and_headers_the_portal_uses(self):
        for method in ("POST", "PATCH", "PUT", "DELETE"):
            response = self.client.options(
                "/api/portal/students/", HTTP_ORIGIN="https://www.sunrise-kg.com",
                HTTP_ACCESS_CONTROL_REQUEST_METHOD=method,
                HTTP_ACCESS_CONTROL_REQUEST_HEADERS="authorization,content-type",
            )
            self.assertEqual(response.status_code, 200, method)
            self.assertEqual(response.headers["Access-Control-Allow-Origin"], "https://www.sunrise-kg.com")
            self.assertIn(method, response.headers["Access-Control-Allow-Methods"])
            self.assertIn("authorization", response.headers["Access-Control-Allow-Headers"].lower())

    def test_a_domain_added_later_works_at_once_without_a_restart_or_settings_change(self):
        origin = "https://www.newschool.com"
        self.assertIsNone(self.allowed(origin))
        SchoolDomain.objects.create(school=School.objects.get(slug="abcd"), domain="www.newschool.com")
        self.assertEqual(self.allowed(origin), origin)

    def test_unlisted_lookalikes_and_deactivated_domains_are_still_refused(self):
        for origin in ("https://www.idealschool.com.evil.com", "https://evil-idealschool.com", "https://sub.abcd.com"):
            self.assertIsNone(self.allowed(origin), origin)
        SchoolDomain.objects.filter(domain="www.abcd.com").update(is_active=False)
        self.assertIsNone(self.allowed("https://www.abcd.com"))


class UnregisteredOriginFallbackTests(APITestCase):
    """An address with no school must still get a clean 404 (so the portal can
    show its school search), without opening the rest of the API."""

    ORIGIN = "https://www.not-attached-yet.com"

    def setUp(self):
        reset_throttles()
        self.school = make_school("ideal")
        SchoolDomain.objects.create(school=self.school, domain="www.idealschool.com")

    def test_the_resolve_lookup_answers_unregistered_origins_with_a_readable_404(self):
        response = self.client.get("/api/public/resolve-domain/", {"host": "www.not-attached-yet.com"}, HTTP_ORIGIN=self.ORIGIN)
        self.assertEqual(response.status_code, 404)
        self.assertEqual(response.headers.get("Access-Control-Allow-Origin"), self.ORIGIN)

    def test_the_public_school_page_is_readable_from_the_search_flow(self):
        response = self.client.get("/api/public/schools/ideal/page/", HTTP_ORIGIN=self.ORIGIN)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.headers.get("Access-Control-Allow-Origin"), self.ORIGIN)

    def test_everything_else_stays_closed_to_unregistered_origins(self):
        for method, path in (
            ("post", "/api/auth/login/"), ("post", "/api/auth/signup/"),
            ("get", "/api/auth/me/"), ("get", "/api/portal/students/"),
            ("get", "/api/admissions/"), ("get", "/api/admin/school-page/"),
        ):
            response = getattr(self.client, method)(path, HTTP_ORIGIN=self.ORIGIN)
            self.assertNotIn("Access-Control-Allow-Origin", response.headers, path)

    def test_the_open_lookups_do_not_allow_writes(self):
        response = self.client.options(
            "/api/public/resolve-domain/", HTTP_ORIGIN=self.ORIGIN, HTTP_ACCESS_CONTROL_REQUEST_METHOD="POST",
        )
        # The preflight is answered, but the resolve view only implements GET.
        self.assertEqual(self.client.post("/api/public/resolve-domain/", {}, HTTP_ORIGIN=self.ORIGIN).status_code, 405)
        self.assertIn(response.status_code, (200, 204))


class PublicPageDomainTests(APITestCase):
    def setUp(self):
        reset_throttles()
        self.school = make_school("ideal")

    def domain(self):
        return self.client.get("/api/public/schools/ideal/page/").data["domain"]

    def test_no_domain_attached_means_none(self):
        self.assertIsNone(self.domain())

    def test_the_first_connected_active_domain_is_the_primary_one(self):
        SchoolDomain.objects.create(school=self.school, domain="localhost:5100")
        SchoolDomain.objects.create(school=self.school, domain="www.idealschool.com")
        self.assertEqual(self.domain(), "localhost:5100")
        SchoolDomain.objects.filter(domain="localhost:5100").update(is_active=False)
        self.assertEqual(self.domain(), "www.idealschool.com")

    def test_another_schools_domain_is_never_returned(self):
        SchoolDomain.objects.create(school=make_school("bright"), domain="www.bright.com")
        self.assertIsNone(self.domain())


class ReservedDomainTests(TestCase):
    """The platform's own hosts can never be claimed as a school's domain."""

    def setUp(self):
        self.school = make_school("ideal")

    def test_the_shared_portal_host_cannot_be_a_school_domain(self):
        from django.core.exceptions import ValidationError
        from django.test import override_settings
        with override_settings(CORS_ALLOWED_ORIGINS=["https://portal.example.com"], ALLOWED_HOSTS=["api.example.com"]):
            for host in ("portal.example.com", "https://Portal.Example.com/", "api.example.com", "www.portal.example.com"):
                with self.assertRaises(ValidationError, msg=host):
                    SchoolDomain.objects.create(school=self.school, domain=host)
            with self.assertRaises(ValidationError):
                SchoolDomain(school=self.school, domain="portal.example.com").full_clean()
            SchoolDomain.objects.create(school=self.school, domain="www.idealschool.com")  # unrelated: fine
        self.assertEqual(self.school.domains.count(), 1)


class HealthEndpointTests(TestCase):
    def test_health_is_public_and_reports_ok(self):
        response = self.client.get("/api/health/")
        self.assertEqual((response.status_code, response.json()), (200, {"status": "ok"}))

    def test_health_reports_unavailable_when_the_database_is_down(self):
        with mock.patch("config.views.connection.cursor", side_effect=Exception("db down")):
            response = self.client.get("/api/health/")
        self.assertEqual((response.status_code, response.json()), (503, {"status": "unavailable"}))


class CrossSchoolSignInLoggingTests(APITestCase):
    def test_a_refused_cross_school_sign_in_is_logged_for_operators(self):
        reset_throttles()
        a = make_school("ideal")
        make_school("bright")
        SchoolDomain.objects.create(school=a, domain="localhost:5100")
        with self.assertLogs("future_einzo.security", level="WARNING") as logs:
            self.client.post(
                "/api/auth/login/", {"school": "bright", "identifier": "x@example.com", "password": "x"},
                format="json", HTTP_ORIGIN="http://localhost:5100",
            )
        self.assertIn("localhost:5100", logs.output[0])
        self.assertIn("bright", logs.output[0])


class HttpsRedirectExemptionTests(TestCase):
    """The reverse proxy asks "may I issue a certificate for this domain?" and
    the load balancer probes health over plain HTTP. A redirect to https would
    make the first a "no" (no school domain would ever get a certificate)."""

    def setUp(self):
        from django.test import override_settings
        school = make_school("ideal")
        SchoolDomain.objects.create(school=school, domain="www.idealschool.com")
        override = override_settings(
            SECURE_SSL_REDIRECT=True,
            SECURE_REDIRECT_EXEMPT=[r"^api/public/resolve-domain/$", r"^api/health/$"],
        )
        override.enable()
        self.addCleanup(override.disable)

    def test_certificate_check_gets_a_real_answer_not_a_redirect(self):
        known = self.client.get("/api/public/resolve-domain/", {"domain": "www.idealschool.com"})
        unknown = self.client.get("/api/public/resolve-domain/", {"domain": "attacker.example"})
        self.assertEqual((known.status_code, unknown.status_code), (200, 404))

    def test_health_probe_is_not_redirected(self):
        self.assertEqual(self.client.get("/api/health/").status_code, 200)

    def test_everything_else_is_still_forced_to_https(self):
        response = self.client.get("/api/auth/me/")
        self.assertEqual(response.status_code, 301)
        self.assertTrue(response["Location"].startswith("https://"))
