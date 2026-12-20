from django.db import migrations, models
from django.utils.text import slugify


def populate_slugs(apps, schema_editor):
    """Gives every pre-existing school a unique slug before it becomes required."""
    School = apps.get_model("accounts", "School")
    taken = set()
    for school in School.objects.all().order_by("pk"):
        base = slugify(school.name)[:50] or "school"
        slug = base
        if slug in taken:
            slug = f"{base}-{school.pk}"
        taken.add(slug)
        school.slug = slug
        school.save(update_fields=["slug"])


class Migration(migrations.Migration):

    dependencies = [
        ("accounts", "0001_initial"),
    ]

    operations = [
        migrations.AddField(
            model_name="school",
            name="mode",
            field=models.CharField(
                choices=[
                    ("kindergarten", "Kindergarten"),
                    ("government_primary", "Government primary"),
                    ("street_children", "Street children"),
                    ("rohingya_camp", "Rohingya camp"),
                ],
                default="kindergarten",
                max_length=30,
            ),
        ),
        migrations.AddField(
            model_name="school",
            name="is_commercial",
            field=models.BooleanField(default=True),
        ),
        migrations.AddField(
            model_name="school",
            name="is_active",
            field=models.BooleanField(default=True),
        ),
        # Add as nullable, backfill, then tighten: a unique non-null column
        # cannot be added directly to a table that already has rows.
        # db_index=False matters on PostgreSQL: SlugField is indexed by default
        # (plus a "_like" companion index), and making the column unique in the
        # last step creates that same "_like" index again -> "relation ... already
        # exists". SQLite does not have that index, so only PostgreSQL showed it.
        migrations.AddField(
            model_name="school",
            name="slug",
            field=models.SlugField(max_length=63, null=True, db_index=False),
        ),
        migrations.RunPython(populate_slugs, migrations.RunPython.noop),
        migrations.AlterField(
            model_name="school",
            name="slug",
            field=models.SlugField(max_length=63, unique=True),
        ),
    ]
