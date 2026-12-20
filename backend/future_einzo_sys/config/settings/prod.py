import os

from django.core.exceptions import ImproperlyConfigured

from .base import *  # noqa: F401,F403

DEBUG = False

# Refuse to boot with the placeholder key from base.py: every token and session
# signature would be forgeable by anyone who has read the source.
if not os.environ.get("DJANGO_SECRET_KEY") or SECRET_KEY.startswith("django-insecure"):  # noqa: F405
    raise ImproperlyConfigured("Set DJANGO_SECRET_KEY to a long random value in production.")

SECURE_SSL_REDIRECT = os.environ.get("DJANGO_SECURE_SSL_REDIRECT", "true").lower() != "false"
# These are called over plain HTTP from inside the server, so a redirect would
# break them: the reverse proxy's "may I issue a certificate for this domain?"
# check (a redirect counts as "no", so no school domain would ever get HTTPS)
# and the load balancer's health probe.
SECURE_REDIRECT_EXEMPT = [r"^api/public/resolve-domain/$", r"^api/health/$"]
SECURE_PROXY_SSL_HEADER = ("HTTP_X_FORWARDED_PROTO", "https")
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
SECURE_CONTENT_TYPE_NOSNIFF = True

ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get("DJANGO_ALLOWED_HOSTS", "").split(",")
    if host.strip()
]
# This is the API's own host(s), e.g. api.futureeinzo.com. School domains are
# served by the portal's web server, not by Django, so they never go here.
if not ALLOWED_HOSTS:
    raise ImproperlyConfigured("Set DJANGO_ALLOWED_HOSTS to the API's host name(s) in production.")

# Behind a reverse proxy every request arrives from the proxy's address, so
# without this every user would share one rate-limit bucket (20 sign-ins a
# minute for the whole platform). DRF then reads the real client from the
# X-Forwarded-For entry this many proxies from the end.
REST_FRAMEWORK = {  # noqa: F405
    **REST_FRAMEWORK,  # noqa: F405
    "NUM_PROXIES": int(os.environ.get("DJANGO_NUM_PROXIES", "1")),
}

LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "formatters": {"plain": {"format": "%(asctime)s %(levelname)s %(name)s: %(message)s"}},
    "handlers": {"console": {"class": "logging.StreamHandler", "formatter": "plain"}},
    "root": {"handlers": ["console"], "level": "WARNING"},
    "loggers": {
        # Sign-ins refused because a school's page targeted another school.
        "future_einzo.security": {"handlers": ["console"], "level": "INFO", "propagate": False},
        "django.request": {"handlers": ["console"], "level": "WARNING", "propagate": False},
    },
}

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.postgresql",
        "NAME": os.environ.get("POSTGRES_DB", "future_einzo"),
        "USER": os.environ.get("POSTGRES_USER", "future_einzo"),
        "PASSWORD": os.environ.get("POSTGRES_PASSWORD", ""),
        "HOST": os.environ.get("POSTGRES_HOST", "localhost"),
        "PORT": os.environ.get("POSTGRES_PORT", "5432"),
    }
}
