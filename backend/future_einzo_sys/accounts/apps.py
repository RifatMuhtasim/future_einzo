from django.apps import AppConfig


class AccountsConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'accounts'

    def ready(self):
        from corsheaders.signals import check_request_enabled

        from .cors import allow_registered_school_domains

        check_request_enabled.connect(
            allow_registered_school_domains, dispatch_uid="allow_registered_school_domains"
        )
