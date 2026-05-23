# ============================================================
# users/serializers.py — User Data Serializers
#
# Serializers convert between:
#   Python objects (Django models) ←→ JSON (what React reads)
#
# We have THREE serializers:
#   1. RegisterSerializer  — for new user registration
#   2. UserSerializer      — for reading/updating user profile
#   3. ChangePasswordSerializer — for changing password
# ============================================================

from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import CustomUser


# ── Serializer 1: User Registration ──────────────────────────
# Used when a new customer creates an account

class RegisterSerializer(serializers.ModelSerializer):

    # Password field — write only means it is never sent back
    # in responses (for security)
    password  = serializers.CharField(
        write_only  = True,
        required    = True,
        validators  = [validate_password],  # Django's built-in validation
    )

    # Confirm password field — must match password
    password2 = serializers.CharField(
        write_only = True,
        required   = True,
    )

    class Meta:
        model  = CustomUser
        fields = [
            'email',
            'first_name',
            'last_name',
            'phone',
            'password',
            'password2',
        ]

    def validate(self, attrs):
        """
        Check that password and password2 match.
        Called automatically when .is_valid() is run.
        """
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError(
                {'password': 'Passwords do not match.'}
            )
        return attrs

    def create(self, validated_data):
        """
        Create and return a new user.
        Removes password2 before creating since it is
        not a field on the model.
        """
        # Remove password2 — not needed for user creation
        validated_data.pop('password2')

        # Create the user using our custom manager
        # set_password() is called inside create_user()
        user = CustomUser.objects.create_user(**validated_data)

        return user


# ── Serializer 2: User Profile ────────────────────────────────
# Used for reading and updating user profile information

class UserSerializer(serializers.ModelSerializer):

    class Meta:
        model  = CustomUser
        fields = [
            'id',
            'email',
            'first_name',
            'last_name',
            'phone',
            'address',
            'city',
            'state',
            'country',
            'date_joined',
        ]
        # These fields cannot be changed through the API
        read_only_fields = ['id', 'email', 'date_joined']


# ── Serializer 3: Change Password ────────────────────────────
# Used when a logged-in user wants to change their password

class ChangePasswordSerializer(serializers.Serializer):

    # Current password — to verify identity
    old_password = serializers.CharField(
        write_only = True,
        required   = True,
    )

    # New password — with validation
    new_password = serializers.CharField(
        write_only = True,
        required   = True,
        validators = [validate_password],
    )

    # Confirm new password
    new_password2 = serializers.CharField(
        write_only = True,
        required   = True,
    )

    def validate(self, attrs):
        """Check that new passwords match."""
        if attrs['new_password'] != attrs['new_password2']:
            raise serializers.ValidationError(
                {'new_password': 'New passwords do not match.'}
            )
        return attrs
