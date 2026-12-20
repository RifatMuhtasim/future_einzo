"""Normalisation of the identifiers (email, phone) an account logs in with.

Uniqueness is enforced per school on the *normalised* value, so
"Parent@Example.com" and "parent@example.com" are the same identity, and so are
"+8801712-345678" and "01712345678".
"""

import re

from django.core.exceptions import ValidationError
from django.core.validators import validate_email

_NON_DIGITS = re.compile(r"\D")


def normalize_email(value):
    value = (value or "").strip().lower()
    return value or None


def normalize_phone(value):
    """Returns digits only, in Bangladesh national format where applicable."""
    digits = _NON_DIGITS.sub("", value or "")
    if not digits:
        return None
    if digits.startswith("880") and len(digits) == 13:
        digits = "0" + digits[3:]
    if not 7 <= len(digits) <= 15:
        raise ValidationError("Enter a valid phone number.")
    return digits


def split_identifier(identifier):
    """Classifies a login identifier as ("email", value) or ("phone", value).

    Raises ValidationError when it is neither.
    """
    identifier = (identifier or "").strip()
    if "@" in identifier:
        validate_email(identifier)
        return "email", normalize_email(identifier)
    phone = normalize_phone(identifier)
    if phone is None:
        raise ValidationError("An email address or phone number is required.")
    return "phone", phone
