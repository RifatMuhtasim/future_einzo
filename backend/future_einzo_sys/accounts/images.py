"""Derived images. Kept small and dependency-free (Pillow is already required
by ImageField)."""

import io

from django.core.files.base import ContentFile
from PIL import Image, ImageOps

THUMBNAIL_BOX = (800, 800)


def make_thumbnail(field_file, box=THUMBNAIL_BOX):
    """A WebP no larger than `box`, upright (EXIF rotation applied) and with
    no EXIF metadata, so a phone never downloads the original just to show a
    grid tile. Returns a ContentFile, or None if the image cannot be read."""
    try:
        field_file.open("rb")
        field_file.seek(0)
        with Image.open(field_file) as image:
            image = ImageOps.exif_transpose(image)
            if image.mode not in ("RGB", "RGBA"):
                image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
            image.thumbnail(box)
            buffer = io.BytesIO()
            image.save(buffer, "WEBP", quality=78, method=4)
    except (OSError, ValueError):
        return None
    finally:
        field_file.seek(0)
    return ContentFile(buffer.getvalue(), name="thumb.webp")
