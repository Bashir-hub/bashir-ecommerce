# ============================================================
# users/admin.py — User Admin Configuration
#
# Registers the CustomUser model in Django Admin so you can:
#   - See all registered customers
#   - Edit customer details
#   - Activate or deactivate accounts
#   - Search customers by name or email
# ============================================================

from django.contrib import admin
from django.contrib.auth.admin import UserAdmin
from .models import CustomUser


@admin.register(CustomUser)
class CustomUserAdmin(UserAdmin):

    # Columns shown in the users list
    list_display  = [
        'email',        # Email address
        'first_name',   # First name
        'last_name',    # Last name
        'phone',        # Phone number
        'is_active',    # Account status
        'is_staff',     # Admin access
        'date_joined',  # Registration date
    ]

    # Clickable column to open user detail
    list_display_links = ['email', 'first_name']

    # Filter sidebar
    list_filter = ['is_active', 'is_staff', 'date_joined']

    # Search bar
    search_fields = ['email', 'first_name', 'last_name', 'phone']

    # Default sort — newest users first
    ordering = ['-date_joined']

    # Fields shown when viewing/editing a user
    fieldsets = [
        ('Account Info', {
            'fields': ('email', 'password'),
        }),
        ('Personal Info', {
            'fields': (
                'first_name',
                'last_name',
                'phone',
            ),
        }),
        ('Delivery Address', {
            'fields': (
                'address',
                'city',
                'state',
                'country',
            ),
        }),
        ('Permissions', {
            'fields': (
                'is_active',
                'is_staff',
                'is_superuser',
            ),
        }),
        ('Important Dates', {
            'fields': (
                'date_joined',
                'last_login',
            ),
        }),
    ]

    # Fields shown when ADDING a new user from Admin
    add_fieldsets = [
        (None, {
            'classes': ('wide',),
            'fields' : (
                'email',
                'first_name',
                'last_name',
                'phone',
                'password1',
                'password2',
                'is_active',
                'is_staff',
            ),
        }),
    ]

    # Read only fields
    readonly_fields = ['date_joined', 'last_login']
