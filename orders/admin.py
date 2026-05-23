# ============================================================
# orders/admin.py — Order Admin Configuration
# ============================================================

from django.contrib import admin
from .models import Order, OrderItem


# Inline allows viewing order items inside the order detail page
class OrderItemInline(admin.TabularInline):
    model          = OrderItem
    extra          = 0              # No empty extra rows
    readonly_fields = ['subtotal']


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display  = [
        'id',
        'user',
        'status',
        'total_price',
        'is_paid',
        'created_at',
    ]

    list_display_links = ['id', 'user']
    list_filter        = ['status', 'is_paid', 'created_at']
    search_fields      = ['user__email', 'delivery_name', 'payment_reference']
    readonly_fields    = ['created_at', 'updated_at', 'paid_at']
    ordering           = ['-created_at']

    # Show order items inside the order detail page
    inlines = [OrderItemInline]

    fieldsets = [
        ('Order Info', {
            'fields': ('user', 'status', 'created_at', 'updated_at'),
        }),
        ('Delivery Address', {
            'fields': (
                'delivery_name',
                'delivery_email',
                'delivery_phone',
                'delivery_address',
                'delivery_city',
                'delivery_state',
                'delivery_country',
            ),
        }),
        ('Payment', {
            'fields': (
                'total_price',
                'delivery_fee',
                'payment_reference',
                'is_paid',
                'paid_at',
            ),
        }),
    ]


@admin.register(OrderItem)
class OrderItemAdmin(admin.ModelAdmin):
    list_display  = ['order', 'name', 'quantity', 'price']
    search_fields = ['name', 'order__id']
    readonly_fields = ['subtotal']
