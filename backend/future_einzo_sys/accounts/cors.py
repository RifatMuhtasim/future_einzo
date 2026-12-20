"""Lets browsers on a school's own domain call the API.

Schools bring their own domains, so the allowed origins cannot be a static list
in settings: any active SchoolDomain is allowed automatically, and an origin
nobody registered is not. Wired to django-cors-headers in AccountsConfig.ready.
"""

from .domains import school_for_origin


def allow_registered_school_domains(sender, request, **kwargs):
    return school_for_origin(request) is not None
