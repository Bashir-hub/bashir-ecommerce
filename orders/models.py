# ============================================================
# orders/models.py — Order Database Models
#
# This file contains TWO models:
#   1. Order     — represents a customer's order
#   2. OrderItem — represents each product inside an order
#
# Flow:
#   Customer adds products to cart (stored in React state)
#   Customer clicks checkout
#   React sends cart data to Django
#   Django creates an Order with multiple OrderItems
#   Customer pays via Paystack
#   Order status updates to "paid"
# ============================================================

from django.db import models
from django.conf import settings
from products.models import Product


# ── Model 1: Order ────────────────────────────────────────────
# Represents a complete order placed by a customer
# Each row = one order (can contain multiple products)

class Order(models.Model):

    # ── Order Status Choices ──
    # These are the possible states an order can be in
    STATUS_CHOICES = [
        ('pending',    'Pending'),      # Order created, not paid yet
        ('paid',       'Paid'),         # Payment confirmed
        ('processing', 'Processing'),   # Being prepared for delivery
        ('shipped',    'Shipped'),      # On the way to customer
        ('delivered',  'Delivered'),    # Received by customer
        ('cancelled',  'Cancelled'),    # Order was cancelled
        ('refunded',   'Refunded'),     # Money returned to customer
    ]

    # Which customer placed this order
    user            = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete    = models.CASCADE,
        related_name = 'orders',
    )

    # Current status of the order
    status          = models.CharField(
        max_length = 20,
        choices    = STATUS_CHOICES,
        default    = 'pending',
    )

    # ── Delivery Address ──
    # Copied from user profile at time of order
    # Stored separately so if user changes address
    # the old order still shows the correct delivery address

    delivery_name    = models.CharField(max_length=200)
    delivery_email   = models.EmailField()
    delivery_phone   = models.CharField(max_length=20)
    delivery_address = models.TextField()
    delivery_city    = models.CharField(max_length=100)
    delivery_state   = models.CharField(max_length=100)
    delivery_country = models.CharField(max_length=100)

    # ── Pricing ──

    # Total price of all items in the order
    total_price     = models.DecimalField(
        max_digits    = 10,
        decimal_places= 2,
        default       = 0,
    )

    # Delivery fee charged to the customer
    delivery_fee    = models.DecimalField(
        max_digits    = 10,
        decimal_places= 2,
        default       = 0,
    )

    # ── Payment Information ──

    # Paystack transaction reference number
    # Used to verify payment with Paystack API
    payment_reference = models.CharField(
        max_length = 200,
        blank      = True,
        null       = True,
    )

    # Whether payment has been confirmed
    is_paid         = models.BooleanField(default=False)

    # When payment was confirmed
    paid_at         = models.DateTimeField(blank=True, null=True)

    # ── Timestamps ──

    created_at      = models.DateTimeField(auto_now_add=True)
    updated_at      = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name        = 'Order'
        verbose_name_plural = 'Orders'
        # Show newest orders first
        ordering            = ['-created_at']

    def __str__(self):
        return f"Order #{self.id} — {self.user.get_full_name()} — {self.status}"

    @property
    def grand_total(self):
        """Total price including delivery fee."""
        return self.total_price + self.delivery_fee

    @property
    def item_count(self):
        """Total number of items in this order."""
        return sum(item.quantity for item in self.items.all())


# ── Model 2: OrderItem ────────────────────────────────────────
# Represents a single product line inside an order
# One order can have many order items

class OrderItem(models.Model):

    # Which order this item belongs to
    order    = models.ForeignKey(
        Order,
        on_delete    = models.CASCADE,
        related_name = 'items',  # allows order.items.all()
    )

    # Which product was ordered
    # SET_NULL means if product deleted, order history remains
    product  = models.ForeignKey(
        Product,
        on_delete    = models.SET_NULL,
        null         = True,
        related_name = 'order_items',
    )

    # Product name at time of order
    # Stored separately so name changes don't affect history
    name     = models.CharField(max_length=300)

    # How many of this product was ordered
    quantity = models.PositiveIntegerField(default=1)

    # Price per unit at time of order
    # Stored separately so price changes don't affect history
    price    = models.DecimalField(
        max_digits    = 10,
        decimal_places= 2,
    )

    # Product image URL at time of order
    image    = models.CharField(max_length=500, blank=True, null=True)

    class Meta:
        verbose_name        = 'Order Item'
        verbose_name_plural = 'Order Items'

    def __str__(self):
        return f"{self.quantity}x {self.name} (Order #{self.order.id})"

    @property
    def subtotal(self):
        """Price × quantity for this item."""
        return self.price * self.quantity
