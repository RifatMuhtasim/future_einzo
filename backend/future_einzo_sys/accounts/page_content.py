"""Validation of the bilingual content stored in SchoolPage.content.

Every key is optional, so a page saved before a section existed still
validates and renders (the frontend hides any section that is missing or
empty). Only plain text is accepted; the frontend renders it as text, never
as HTML, and links must be http(s).

Shape:
    {
      # Language-neutral settings
      "theme":   {"accent": "#0f766e"},
      "grades":  ["play", "nursery", "class_1", ...],        # GradeLevel values
      "contact": {"phone": str, "email": str, "map_url": "https://..."},
      "social":  [{"network": "facebook", "url": "https://..."}],

      # One block per language ("bn", "en"); a third language is one more key
      "bn": {
        "headline": str, "tagline": str, "about": str, "mission": str,
        "welcome":   {"name": str, "role": str, "message": str},
        "activities": [{"title": str, "description": str}],   # shown as Programs
        "learning":  str,                                      # overrides the default explanation
        "stats":     [{"value": str, "label": str}],
        "notices":   [{"title": str, "body": str, "date": "YYYY-MM-DD"}],
        "admission": {"intro": str, "steps": [str], "documents": [str]},
        "faq":       [{"question": str, "answer": str}],
        "address": str, "hours": str,
      },
      "en": {...}
    }

Gallery photos are uploaded files, so they live in SchoolPhoto, not here.
"""

import datetime
import re

from django.core.exceptions import ValidationError
from django.core.validators import EmailValidator

from students.constants import GradeLevel

LOCALES = ("bn", "en")
SOCIAL_NETWORKS = ("facebook", "youtube", "instagram", "x", "linkedin", "tiktok", "whatsapp", "website")

# Text fields: max characters.
TEXT = {
    "headline": 200,
    "tagline": 300,
    "about": 5000,
    "mission": 1000,
    "learning": 1000,
    "address": 300,
    "hours": 300,
}
# Lists of objects: (max items, {field: max characters}).
OBJECT_LISTS = {
    "activities": (12, {"title": 120, "description": 500}),
    "stats": (6, {"value": 20, "label": 60}),
    "notices": (20, {"title": 160, "body": 1000, "date": 10}),
    "faq": (20, {"question": 300, "answer": 2000}),
}
# Objects with only text fields.
OBJECTS = {
    "welcome": {"name": 120, "role": 120, "message": 2000},
}
ADMISSION_TEXT = {"intro": 1000}
ADMISSION_LISTS = {"steps": (8, 300), "documents": (12, 200)}
CONTACT = {"phone": 40, "email": 254, "map_url": 500}
URL_MAX = 500

# Kept for callers that read the old limits.
LIMITS = {"headline": 200, "about": 5000, "activities": 12, "title": 120, "description": 500}

_HEX = re.compile(r"^#[0-9a-fA-F]{6}$")
_PHONE = re.compile(r"^[0-9+()\-\s]*$")


def _check_text(errors, path, value, limit):
    if not isinstance(value, str):
        errors.append(f"{path} must be text.")
    elif len(value) > limit:
        errors.append(f"{path} is too long (max {limit} characters).")


def _is_web_url(value):
    return isinstance(value, str) and value.startswith(("https://", "http://")) and len(value) <= URL_MAX and " " not in value


def _check_object(errors, path, value, fields):
    if not isinstance(value, dict):
        errors.append(f"{path} must be an object.")
        return
    unknown = set(value) - set(fields)
    if unknown:
        errors.append(f"{path} has unknown fields: {', '.join(sorted(unknown))}.")
    for field, limit in fields.items():
        if field in value:
            _check_text(errors, f"{path}.{field}", value[field], limit)


def _check_object_list(errors, path, value, max_items, fields):
    if not isinstance(value, list):
        errors.append(f"{path} must be a list.")
        return
    if len(value) > max_items:
        errors.append(f"{path} has too many items (max {max_items}).")
    for index, item in enumerate(value[:max_items]):
        item_path = f"{path}[{index}]"
        if not isinstance(item, dict) or set(item) - set(fields):
            errors.append(f"{item_path} may only have: {', '.join(fields)}.")
            continue
        for field, limit in fields.items():
            if field in item:
                _check_text(errors, f"{item_path}.{field}", item[field], limit)
        date = item.get("date")
        if isinstance(date, str) and date:
            try:
                datetime.date.fromisoformat(date)
            except ValueError:
                errors.append(f"{item_path}.date must be a date (YYYY-MM-DD).")


def _check_text_list(errors, path, value, max_items, limit):
    if not isinstance(value, list):
        errors.append(f"{path} must be a list.")
        return
    if len(value) > max_items:
        errors.append(f"{path} has too many items (max {max_items}).")
    for index, item in enumerate(value[:max_items]):
        _check_text(errors, f"{path}[{index}]", item, limit)


def _locale_errors(errors, locale, block):
    if not isinstance(block, dict):
        errors.append(f"{locale} must be an object.")
        return
    for key, value in block.items():
        path = f"{locale}.{key}"
        if key in TEXT:
            _check_text(errors, path, value, TEXT[key])
        elif key in OBJECT_LISTS:
            max_items, fields = OBJECT_LISTS[key]
            _check_object_list(errors, path, value, max_items, fields)
        elif key in OBJECTS:
            _check_object(errors, path, value, OBJECTS[key])
        elif key == "admission":
            if not isinstance(value, dict):
                errors.append(f"{path} must be an object.")
                continue
            unknown = set(value) - set(ADMISSION_TEXT) - set(ADMISSION_LISTS)
            if unknown:
                errors.append(f"{path} has unknown fields: {', '.join(sorted(unknown))}.")
            for field, limit in ADMISSION_TEXT.items():
                if field in value:
                    _check_text(errors, f"{path}.{field}", value[field], limit)
            for field, (max_items, limit) in ADMISSION_LISTS.items():
                if field in value:
                    _check_text_list(errors, f"{path}.{field}", value[field], max_items, limit)
        else:
            errors.append(f"Unknown field '{path}'.")


def _theme_errors(errors, value):
    if not isinstance(value, dict) or set(value) - {"accent"}:
        errors.append("theme may only have an accent colour.")
        return
    accent = value.get("accent")
    if accent not in (None, "") and (not isinstance(accent, str) or not _HEX.match(accent)):
        errors.append("theme.accent must be a colour like #0f766e.")


def _grades_errors(errors, value):
    if not isinstance(value, list):
        errors.append("grades must be a list.")
        return
    allowed = set(GradeLevel.values)
    unknown = [grade for grade in value if grade not in allowed]
    if unknown:
        errors.append(f"grades has unknown class levels: {', '.join(map(str, unknown))}.")
    if len(set(value)) != len(value):
        errors.append("grades lists a class twice.")


def _contact_errors(errors, value):
    if not isinstance(value, dict):
        errors.append("contact must be an object.")
        return
    unknown = set(value) - set(CONTACT)
    if unknown:
        errors.append(f"contact has unknown fields: {', '.join(sorted(unknown))}.")
    for field, limit in CONTACT.items():
        if field in value:
            _check_text(errors, f"contact.{field}", value[field], limit)
    phone, email, map_url = value.get("phone"), value.get("email"), value.get("map_url")
    if isinstance(phone, str) and not _PHONE.match(phone):
        errors.append("contact.phone may only contain digits, spaces and + ( ) -.")
    if isinstance(email, str) and email:
        try:
            EmailValidator()(email)
        except ValidationError:
            errors.append("contact.email is not a valid email address.")
    if isinstance(map_url, str) and map_url and not _is_web_url(map_url):
        errors.append("contact.map_url must be a link starting with https://.")


def _social_errors(errors, value):
    if not isinstance(value, list):
        errors.append("social must be a list.")
        return
    if len(value) > len(SOCIAL_NETWORKS):
        errors.append(f"social has too many items (max {len(SOCIAL_NETWORKS)}).")
    for index, item in enumerate(value):
        path = f"social[{index}]"
        if not isinstance(item, dict) or set(item) != {"network", "url"}:
            errors.append(f"{path} must have exactly a network and a url.")
            continue
        if item["network"] not in SOCIAL_NETWORKS:
            errors.append(f"{path}.network must be one of: {', '.join(SOCIAL_NETWORKS)}.")
        if not _is_web_url(item["url"]):
            errors.append(f"{path}.url must be a link starting with https://.")


SHARED_KEYS = {
    "theme": _theme_errors,
    "grades": _grades_errors,
    "contact": _contact_errors,
    "social": _social_errors,
}


def content_errors(content):
    """Returns a list of problems with `content`; empty means valid."""
    if not isinstance(content, dict):
        return ["Content must be an object keyed by language."]
    errors = []
    for key, value in content.items():
        if key in SHARED_KEYS:
            SHARED_KEYS[key](errors, value)
        elif key in LOCALES:
            _locale_errors(errors, key, value)
        else:
            errors.append(f"Unsupported language or section '{key}'.")
    return errors
