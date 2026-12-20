"""School domains: how a request's address identifies its school.

A school brings its own address (www.idealschool.com). In development each
school is a different port on localhost (localhost:5100, localhost:5101, ...),
so the *port is part of the host* and is stored and matched as such.
"""

import re
from urllib.parse import urlparse

from django.core.exceptions import ValidationError

_SCHEME = re.compile(r"^[a-z][a-z0-9+.\-]*://")
_LABEL = r"[a-z0-9](?:[a-z0-9\-]{0,61}[a-z0-9])?"
_HOST = re.compile(rf"^{_LABEL}(?:\.{_LABEL})*(?::\d{{1,5}})?$")
_DEFAULT_PORTS = (":80", ":443")


def normalize_domain(value):
    """Reduces what a person typed to a bare host[:port], or raises.

    "https://WWW.IdealSchool.com/about" -> "www.idealschool.com"
    "localhost:5100"                    -> "localhost:5100"
    """
    host = (value or "").strip().lower()
    host = _SCHEME.sub("", host)
    host = re.split(r"[/?#]", host, maxsplit=1)[0].rstrip(".")
    for port in _DEFAULT_PORTS:
        if host.endswith(port):
            host = host[: -len(port)]
    if not host or len(host) > 253 or not _HOST.match(host):
        raise ValidationError("Enter a domain such as www.idealschool.com (no paths or spaces).")
    return host


def reserved_hosts():
    """Hosts that belong to the platform itself and may never be a school's
    domain: the API host(s) and the shared portal host(s) from settings.
    Registering one would turn the shared school search (or the API) into a
    single school's site."""
    from django.conf import settings

    reserved = set()
    for allowed in settings.ALLOWED_HOSTS:
        if allowed and allowed != "*" and not allowed.startswith("."):
            reserved.add(allowed.lower())
    for origin in settings.CORS_ALLOWED_ORIGINS:
        netloc = urlparse(origin).netloc.lower()
        for port in _DEFAULT_PORTS:
            if netloc.endswith(port):
                netloc = netloc[: -len(port)]
        if netloc:
            reserved.add(netloc)
    return reserved


def host_variants(host):
    """The host plus its www/apex twin, so idealschool.com and www.idealschool.com
    reach the same school whichever one was registered."""
    twin = host[4:] if host.startswith("www.") else f"www.{host}"
    return [host, twin]


def primary_domain(school):
    """The address a school is reached at: its first-connected active domain
    (so it stays stable when more are added later), or None."""
    row = school.domains.filter(is_active=True).order_by("created_at", "domain").first()
    return row.domain if row else None


def school_for_host(host):
    """The active School served at `host`, or None. An exact match wins over
    the www/apex twin."""
    from .models import SchoolDomain  # local: models import this module

    try:
        host = normalize_domain(host)
    except ValidationError:
        return None
    candidates = host_variants(host)
    rows = SchoolDomain.objects.select_related("school").filter(
        domain__in=candidates, is_active=True, school__is_active=True
    )
    by_domain = {row.domain: row.school for row in rows}
    for candidate in candidates:  # exact host first
        if candidate in by_domain:
            return by_domain[candidate]
    return None


def school_for_origin(request):
    """The school whose registered domain made this browser request (from the
    Origin header), or None for non-browser clients and unregistered origins."""
    origin = request.META.get("HTTP_ORIGIN", "")
    if not origin:
        return None
    return school_for_host(urlparse(origin).netloc)
