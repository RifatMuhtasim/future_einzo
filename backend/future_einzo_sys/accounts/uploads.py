"""Upload paths that never contain the uploader's filename.

Children's photos are personal data: an original name like "rahim-class1.jpg"
is both guessable and identifying, and two uploads with the same name would
collide. Files get a random name; only a known image extension is kept.
(Module-level functions rather than lambdas, so migrations can reference them.)
"""

import os
import uuid

_IMAGE_EXTENSIONS = {".jpg", ".jpeg", ".png", ".gif", ".webp"}


def _random_path(folder, filename):
    extension = os.path.splitext(filename)[1].lower()
    if extension not in _IMAGE_EXTENSIONS:
        extension = ""
    return f"{folder}/{uuid.uuid4().hex}{extension}"


def account_photo_path(instance, filename):
    return _random_path("accounts/photos", filename)


def student_photo_path(instance, filename):
    return _random_path("students/photos", filename)


def school_logo_path(instance, filename):
    return _random_path("schools/logos", filename)


def school_cover_path(instance, filename):
    return _random_path("schools/covers", filename)


def school_gallery_path(instance, filename):
    return _random_path("schools/gallery", filename)


def school_gallery_thumb_path(instance, filename):
    return _random_path("schools/gallery/thumbs", filename)
