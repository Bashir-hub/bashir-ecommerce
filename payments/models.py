# ============================================================
# payments/models.py — Payment Database Model
#
# Stores every payment transaction made through Paystack.
#
# Flow:
#   1. Customer clicks "Pay Now" on checkout page
#   2. React calls Django to initialize payment
#   3. Django creates a Payment record with status "pending"
#   4. Django calls Paystack API to get payment URL
#   5. Customer is redirected to Paystack payment page
#   6. Customer pays on Paystack
#   7. Paystack redirects back to our website
#   8. Django verifies payment with Paystack API
#   9. Payment status updates to "success"
#   10. Order status updates to "paid"
# ============================================================

from django.db import models
from django.conf import settings
from orders.models import Order


class Payment(models.Model):

    # ── Payment Status Choices ──
    STATUS_CHOICES = [
        ('pending',   'Pending'),    # Payment initialized but not completed
        ('success',   'Success'),    # Payment confirmed by Paystack
        ('failed',    'Failed'),     # Payment failed or declined
        ('cancelled', 'Cancelled'),  # Customer cancelled payment
    ]

    # Which user made this payment
    user      = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete    = models.CASCADE,
        related_name = 'payments',
    )

    # Which order this payment is for
    order     = models.OneToOneField(
        Order,
        on_delete    = models.CASCADE,
        related_name = 'payment',
    )

    # Unique reference number from Paystack
    # Used to verify the payment with Paystack API
    reference = models.CharField(
        max_length = 200,
        unique     = True,
    )

    # Amount paid in Naira (kobo in Paystack — we convert)
    amount    = models.DecimalField(
        max_digits    = 10,
        decimal_places= 2,
    )

    # Current status of the payment
    status    = models.CharField(
        max_length = 20,
        choices    = STATUS_CHOICES,
        default    = 'pending',
    )

    # Email used for the payment
    email     = models.EmailField()

    # Raw response from Paystack API stored as text
    # Useful for debugging payment issues
    paystack_response = models.TextField(
        blank = True,
        null  = True,
    )

    # When the payment was initiated
    created_at = models.DateTimeField(auto_now_add=True)

    # When the payment was last updated
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name        = 'Payment'
        verbose_name_plural = 'Payments'
        ordering            = ['-created_at']

    def __str__(self):
        return f"Payment {self.reference} — {self.status}"
