# ============================================================
# users/models.py — Custom User Model
#
# We create a CUSTOM user model instead of using Django's
# default one. This allows us to:
#   1. Use email as the login field instead of username
#   2. Add extra fields like phone number and address
#
# IMPORTANT: This must be set up BEFORE running any migrations
# because Django builds everything else on top of the user model
# ============================================================

from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager, PermissionsMixin


# ── Custom User Manager ───────────────────────────────────────
# The manager controls how users are CREATED
# We override it to make email the required field
# instead of username

class CustomUserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):
        """
        Creates a regular user account.
        Called when a customer registers on the website.
        """
        # Email is required — raise error if not provided
        if not email:
            raise ValueError('Email address is required')

        # Normalize email — converts to lowercase
        # Example: "Bashir@Gmail.COM" → "bashir@gmail.com"
        email = self.normalize_email(email)

        # Create the user object with the provided fields
        user = self.model(email=email, **extra_fields)

        # Hash the password for security
        # Never store plain text passwords!
        user.set_password(password)

        # Save the user to the database
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):
        """
        Creates an admin/superuser account.
        Called when running: python manage.py createsuperuser
        """
        # Superusers must have these permissions
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)

        # Use the regular create_user method
        return self.create_user(email, password, **extra_fields)


# ── Custom User Model ─────────────────────────────────────────
# This replaces Django's default User model
# Every customer who registers gets a row in this table

class CustomUser(AbstractBaseUser, PermissionsMixin):

    # ── Basic Information ──

    # Email is used as the login field (instead of username)
    email      = models.EmailField(unique=True)

    # Customer's first name
    first_name = models.CharField(max_length=100)

    # Customer's last name
    last_name  = models.CharField(max_length=100)

    # Customer's phone number (optional)
    phone      = models.CharField(max_length=20, blank=True, null=True)

    # ── Address Information ──

    # Street address for delivery
    address    = models.TextField(blank=True, null=True)

    # City for delivery
    city       = models.CharField(max_length=100, blank=True, null=True)

    # State for delivery
    state      = models.CharField(max_length=100, blank=True, null=True)

    # Country for delivery
    country    = models.CharField(max_length=100, blank=True, null=True)

    # ── Account Status ──

    # True if the account is active (not banned/deleted)
    is_active    = models.BooleanField(default=True)

    # True if the user can access Django Admin
    is_staff     = models.BooleanField(default=False)

    # Date and time when the account was created
    date_joined  = models.DateTimeField(auto_now_add=True)

    # Date and time of last profile update
    updated_at   = models.DateTimeField(auto_now=True)

    # Tell Django to use our custom manager
    objects = CustomUserManager()

    # Use email as the login field instead of username
    USERNAME_FIELD = 'email'

    # These fields are required when creating a superuser
    REQUIRED_FIELDS = ['first_name', 'last_name']

    class Meta:
        verbose_name        = 'User'
        verbose_name_plural = 'Users'
        # Show newest users first in Django Admin
        ordering            = ['-date_joined']

    def __str__(self):
        # Text shown in Django Admin list view
        return f"{self.first_name} {self.last_name} ({self.email})"

    def get_full_name(self):
        # Returns the user's full name
        return f"{self.first_name} {self.last_name}"
