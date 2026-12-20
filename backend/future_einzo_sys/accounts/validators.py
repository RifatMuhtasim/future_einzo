from django.conf import settings
from django.core.exceptions import ValidationError


def validate_image_size(file):
    """Caps uploaded image size. ImageField itself verifies it is a real image."""
    limit = settings.MAX_IMAGE_UPLOAD_BYTES
    if file.size > limit:
        raise ValidationError(f"Image is too large (max {limit // (1024 * 1024)} MB).")
