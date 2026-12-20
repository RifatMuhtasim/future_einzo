"""Role and tenant checks shared by every portal endpoint.

Two independent questions are asked of each request:
  1. does the caller's role allow this endpoint?  -> `HasRole`
  2. does the target record belong to the caller's school?  -> `IsSameSchool`
     (object level), on top of every queryset being filtered to the caller's
     school so another school's record is a 404 before it is ever fetched.
Both must pass; a valid role at the wrong school gets nothing.
"""

from rest_framework.permissions import BasePermission

from .models import Account, MANAGER_ROLES, STAFF_ROLES


def _is_account(user):
    return isinstance(user, Account) and user.is_active


class HasRole(BasePermission):
    """Subclass-free use: `permission_classes = [HasRole.of("owner", "admin")]`."""

    roles = ()

    @classmethod
    def of(cls, *roles):
        return type("HasRole_" + "_".join(roles), (cls,), {"roles": tuple(roles)})

    def has_permission(self, request, view):
        return _is_account(request.user) and request.user.role in self.roles


IsManager = HasRole.of(*MANAGER_ROLES)
IsStaff = HasRole.of(*STAFF_ROLES)
IsParent = HasRole.of("parent")


def school_id_of(obj):
    """The school an object belongs to, directly or through its student."""
    if hasattr(obj, "school_id"):
        return obj.school_id
    student = getattr(obj, "student", None)
    if student is not None:
        return student.school_id
    return None


class IsSameSchool(BasePermission):
    def has_object_permission(self, request, view, obj):
        return _is_account(request.user) and school_id_of(obj) == request.user.school_id
