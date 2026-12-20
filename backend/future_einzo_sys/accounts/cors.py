"""Lets browsers on a school's own domain call the API.

Schools bring their own domains, so the allowed origins cannot be a static list
in settings: any active SchoolDomain is allowed automatically, and an origin
nobody registered is not. Wired to django-cors-headers in AccountsConfig.ready.

One exception: the two public, unauthenticated, read-only lookups the portal
needs *before* it knows which school it is serving. A browser on an address no
school has registered (the shared portal host, or a domain pointed here before
anyone attached it) must still be able to ask "is there a school here?" and get
a clean "no", so the portal can fall back to its school search instead of
failing as if the server were down. They return only what the school's own
public page already shows.
"""

import re

from .domains import school_for_origin

_PUBLIC_LOOKUPS = re.compile(r"^/api/public/(resolve-domain|schools/[^/]+/page)/$")


def allow_registered_school_domains(sender, request, **kwargs):
    if request.method in ("GET", "HEAD", "OPTIONS") and _PUBLIC_LOOKUPS.match(request.path):
        return True
    return school_for_origin(request) is not None
