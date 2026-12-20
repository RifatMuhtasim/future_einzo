"""School modes and the feature flags that hang off them.

Everything that behaves differently per kind of school reads its flag through
`school_feature()`. Views and serializers must never test `school.mode`
directly: adding a fifth mode is one `SchoolMode` choice plus one entry in
`SCHOOL_MODE_FEATURES`, with no other code touched.
"""

from django.db import models


class SchoolMode(models.TextChoices):
    KINDERGARTEN = "kindergarten", "Kindergarten"
    GOVERNMENT_PRIMARY = "government_primary", "Government primary"
    STREET_CHILDREN = "street_children", "Street children"
    ROHINGYA_CAMP = "rohingya_camp", "Rohingya camp"


# `default_is_commercial` seeds School.is_commercial for new schools.
# `billing_enabled` is the flag billing features must check; pedagogical
# features never look at it, so free schools lose nothing but billing.
SCHOOL_MODE_FEATURES = {
    SchoolMode.KINDERGARTEN: {"default_is_commercial": True, "billing_enabled": True},
    SchoolMode.GOVERNMENT_PRIMARY: {"default_is_commercial": False, "billing_enabled": False},
    SchoolMode.STREET_CHILDREN: {"default_is_commercial": False, "billing_enabled": False},
    SchoolMode.ROHINGYA_CAMP: {"default_is_commercial": False, "billing_enabled": False},
}

_FALLBACK_FEATURES = {"default_is_commercial": False, "billing_enabled": False}


def school_feature(school, flag):
    """Returns the value of a mode-level feature flag for a school.

    Unknown modes fall back to the most restrictive defaults rather than
    raising, so a half-configured school cannot take a page down.
    """
    features = SCHOOL_MODE_FEATURES.get(school.mode, _FALLBACK_FEATURES)
    return features.get(flag, _FALLBACK_FEATURES.get(flag))
