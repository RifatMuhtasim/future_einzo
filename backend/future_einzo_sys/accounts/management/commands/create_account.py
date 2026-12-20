import getpass

from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError

from accounts.models import Account, Role, School


class Command(BaseCommand):
    help = "Create a school account (e.g. the first owner of a new school)."

    def add_arguments(self, parser):
        parser.add_argument("--school", required=True, help="School slug.")
        parser.add_argument("--role", required=True, choices=[r.value for r in Role])
        parser.add_argument("--name", required=True)
        parser.add_argument("--email")
        parser.add_argument("--phone")
        parser.add_argument("--password", help="Prompted for when omitted.")

    def handle(self, *args, **options):
        school = School.objects.filter(slug=options["school"]).first()
        if school is None:
            raise CommandError(f"No school with slug '{options['school']}'.")
        password = options["password"] or getpass.getpass("Password: ")
        try:
            account = Account.objects.create_account(
                school,
                options["role"],
                password,
                full_name=options["name"],
                email=options["email"],
                phone=options["phone"],
            )
        except ValidationError as exc:
            raise CommandError("; ".join(exc.messages))
        self.stdout.write(self.style.SUCCESS(f"Created {account}"))
