# ============================================================
# payments/serializers.py — Payment Data Serializers
#
# Converts Payment model instances to JSON
# so React can display payment information.
# ============================================================

from rest_framework import serializers
from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):

    # Human readable status label
    # Example: 'success' → 'Success'
    status_display = serializers.CharField(
        source    = 'get_status_display',
        read_only = True,
    )

    class Meta:
        model  = Payment
        fields = [
            'id',
            'reference',     # Unique Paystack reference
            'amount',        # Amount paid
            'status',        # Short status code
            'status_display',# Human readable status
            'email',         # Email used for payment
            'created_at',    # When payment was initiated
            'updated_at',    # When payment was last updated
        ]
        # All fields are read only — payments are never
        # created or modified directly through this serializer
        # They are created in views.py via Paystack API
        read_only_fields = [
            'id',
            'reference',
            'amount',
            'status',
            'email',
            'created_at',
            'updated_at',
        ]
