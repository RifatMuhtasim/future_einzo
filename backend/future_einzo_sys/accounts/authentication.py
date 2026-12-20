from rest_framework import authentication, exceptions

from .models import AccountToken


class AccountTokenAuthentication(authentication.BaseAuthentication):
    """`Authorization: Token <key>` for tenant-scoped Accounts.

    Same header the offline PWA already sends, but resolved against
    AccountToken so expired tokens and deactivated accounts are refused.
    """

    keyword = "Token"

    def authenticate(self, request):
        parts = authentication.get_authorization_header(request).split()
        if not parts or parts[0].lower() != self.keyword.lower().encode():
            return None
        if len(parts) != 2:
            raise exceptions.AuthenticationFailed("Invalid token header.")
        try:
            key = parts[1].decode()
        except UnicodeError:
            raise exceptions.AuthenticationFailed("Invalid token header.")

        token = AccountToken.lookup(key)
        if token is None or not token.account.is_active or not token.account.school.is_active:
            raise exceptions.AuthenticationFailed("Invalid or expired token.")
        return token.account, token

    def authenticate_header(self, request):
        return self.keyword
