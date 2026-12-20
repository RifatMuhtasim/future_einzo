"""Validation of the bilingual marketing content stored in SchoolPage.content.

Shape (one block per locale, so a third language is one more key):
    {"bn": {"headline": str, "about": str, "activities": [{"title": str, "description": str}]},
     "en": {...}}
Only plain text is accepted; the frontend renders it as text, never as HTML.
"""

LOCALES = ("bn", "en")
LIMITS = {"headline": 200, "about": 5000, "activities": 12, "title": 120, "description": 500}


def _check_text(errors, path, value, limit):
    if not isinstance(value, str):
        errors.append(f"{path} must be text.")
    elif len(value) > limit:
        errors.append(f"{path} is too long (max {limit} characters).")


def content_errors(content):
    """Returns a list of problems with `content`; empty means valid."""
    if not isinstance(content, dict):
        return ["Content must be an object keyed by language."]
    errors = []
    for locale, block in content.items():
        if locale not in LOCALES:
            errors.append(f"Unsupported language '{locale}'.")
            continue
        if not isinstance(block, dict):
            errors.append(f"{locale} must be an object.")
            continue
        for key, value in block.items():
            path = f"{locale}.{key}"
            if key in ("headline", "about"):
                _check_text(errors, path, value, LIMITS[key])
            elif key == "activities":
                if not isinstance(value, list):
                    errors.append(f"{path} must be a list.")
                    continue
                if len(value) > LIMITS["activities"]:
                    errors.append(f"{path} has too many items (max {LIMITS['activities']}).")
                for index, item in enumerate(value[: LIMITS["activities"]]):
                    if not isinstance(item, dict) or set(item) - {"title", "description"}:
                        errors.append(f"{path}[{index}] must have only a title and description.")
                        continue
                    for field in ("title", "description"):
                        if field in item:
                            _check_text(errors, f"{path}[{index}].{field}", item[field], LIMITS[field])
            else:
                errors.append(f"Unknown field '{path}'.")
    return errors
