# ============================================================
# payments/admin.py — Payment Admin Configuration
# ============================================================

from django.contrib import admin
from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):

    list_display  = [
        'reference',
        'user',
        'order',
        'amount',
        'status',
        'created_at',
    ]

    list_display_links = ['reference']
    list_filter        = ['status', 'created_at']
    search_fields      = ['reference', 'user__email', 'order__id']
    readonly_fields    = ['created_at', 'updated_at', 'paystack_response']
    ordering           = ['-created_at']
