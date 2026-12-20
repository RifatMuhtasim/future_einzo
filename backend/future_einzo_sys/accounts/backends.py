"""Tenant-scoped authentication.

Login always happens in the context of one school: the same email can exist at
many schools, so an identifier alone never identifies an account. This backend
is called directly by the login view and is deliberately NOT listed in
AUTHENTICATION_BACKENDS, so Django admin keeps using its own ModelBackend.
"""

from django.contrib.auth.hashers import check_password, make_password
from django.core.exceptions import ValidationError

from .identifiers import split_identifier
from .models import Account

# Hashed once at import so an unknown identifier costs the same time as a
# wrong password; otherwise response time would reveal which accounts exist.
_DUMMY_HASH = make_password("not-a-real-password")


class TenantBackend:
    def authenticate(self, school, identifier, password):
        """Returns the Account for (school, identifier, password), or None."""
        if school is None or not school.is_active or not password:
            return None
        try:
            field, value = split_identifier(identifier)
        except ValidationError:
            check_password(password, _DUMMY_HASH)
            return None

        account = Account.objects.filter(school=school, **{field: value}).first()
        if account is None:
            check_password(password, _DUMMY_HASH)
            return None
        if account.check_password(password) and account.is_active:
            return account
        return None
