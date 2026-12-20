from django.db import models


class GradeLevel(models.TextChoices):
    """The classes a school admits into."""

    PLAY = "play", "Play"
    NURSERY = "nursery", "Nursery"
    CLASS_1 = "class_1", "Class 1"
    CLASS_2 = "class_2", "Class 2"
    CLASS_3 = "class_3", "Class 3"
    CLASS_4 = "class_4", "Class 4"
    CLASS_5 = "class_5", "Class 5"


class BloodGroup(models.TextChoices):
    A_POS = "A+", "A+"
    A_NEG = "A-", "A-"
    B_POS = "B+", "B+"
    B_NEG = "B-", "B-"
    AB_POS = "AB+", "AB+"
    AB_NEG = "AB-", "AB-"
    O_POS = "O+", "O+"
    O_NEG = "O-", "O-"


class AdmissionStatus(models.TextChoices):
    DRAFT = "draft", "Draft"
    REQUESTED = "requested", "Requested"
    ACCEPTED = "accepted", "Accepted"
    REJECTED = "rejected", "Rejected"


class RequestStatus(models.TextChoices):
    PENDING = "pending", "Pending"
    ACCEPTED = "accepted", "Accepted"
    REJECTED = "rejected", "Rejected"
