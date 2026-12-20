"""Helpers shared by the test suites of every app."""

import itertools

from django.core.cache import cache

from .models import Account, AccountToken, School

PASSWORD = "S3cure-pass-phrase"
_counter = itertools.count(1)


def make_school(slug=None, **extra):
    n = next(_counter)
    slug = slug or f"school-{n}"
    return School.objects.create(name=extra.pop("name", slug.title()), slug=slug, **extra)


def make_account(school, role="teacher", **extra):
    n = next(_counter)
    extra.setdefault("full_name", f"{role.title()} {n}")
    if "email" not in extra and "phone" not in extra:
        extra["email"] = f"{role}{n}@example.com"
    return Account.objects.create_account(school, role, extra.pop("password", PASSWORD), **extra)


def login_as(client, account):
    key, _ = AccountToken.issue(account)
    client.credentials(HTTP_AUTHORIZATION=f"Token {key}")
    return key


def reset_throttles():
    """Auth endpoints are rate limited per IP; every test shares 127.0.0.1."""
    cache.clear()
