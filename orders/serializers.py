# ============================================================
# orders/serializers.py — Order Data Serializers
# ============================================================

from rest_framework import serializers
from .models import Order, OrderItem


# ── Serializer 1: Order Item ──────────────────────────────────

class OrderItemSerializer(serializers.ModelSerializer):

    # Computed subtotal for this item
    subtotal = serializers.ReadOnlyField()

    class Meta:
        model  = OrderItem
        fields = [
            'id',
            'name',
            'quantity',
            'price',
            'image',
            'subtotal',
        ]


# ── Serializer 2: Order ───────────────────────────────────────

class OrderSerializer(serializers.ModelSerializer):

    # Include all items in this order
    items       = OrderItemSerializer(many=True, read_only=True)

    # Computed fields from model properties
    grand_total = serializers.ReadOnlyField()
    item_count  = serializers.ReadOnlyField()

    # Human readable status label
    status_display = serializers.CharField(
        source    = 'get_status_display',
        read_only = True,
    )

    class Meta:
        model  = Order
        fields = [
            'id',
            'status',
            'status_display',
            'delivery_name',
            'delivery_email',
            'delivery_phone',
            'delivery_address',
            'delivery_city',
            'delivery_state',
            'delivery_country',
            'total_price',
            'delivery_fee',
            'grand_total',
            'item_count',
            'payment_reference',
            'is_paid',
            'paid_at',
            'items',
            'created_at',
        ]
        read_only_fields = [
            'id',
            'status',
            'is_paid',
            'paid_at',
            'payment_reference',
            'created_at',
        ]


# ── Serializer 3: Create Order ────────────────────────────────
# Used when React sends checkout data to create a new order

class CreateOrderSerializer(serializers.Serializer):

    # Delivery information
    delivery_name    = serializers.CharField(max_length=200)
    delivery_email   = serializers.EmailField()
    delivery_phone   = serializers.CharField(max_length=20)
    delivery_address = serializers.CharField()
    delivery_city    = serializers.CharField(max_length=100)
    delivery_state   = serializers.CharField(max_length=100)
    delivery_country = serializers.CharField(max_length=100)

    # Cart items sent from React
    # Each item has: product_id, quantity
    items = serializers.ListField(
        child = serializers.DictField()
    )
