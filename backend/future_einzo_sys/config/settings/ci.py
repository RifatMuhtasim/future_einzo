"""Development behaviour on PostgreSQL, for CI and for checking migrations.

Production runs on PostgreSQL but everyday development and most tests run on
SQLite, which is more forgiving (it ignores some constraint and locking rules).
This runs the same code against the real database engine.

    POSTGRES_HOST=localhost POSTGRES_PORT=5432 python manage.py test --settings=config.settings.ci
"""

import os

from .dev import *  # noqa: F401,F403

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
