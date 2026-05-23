# ============================================================
# payments/views.py — Payment API Views
#
# TWO endpoints:
#
#   1. InitializePaymentView → POST /api/payments/initialize/
#      Creates a payment record and gets Paystack payment URL
#      React redirects customer to that URL to pay
#
#   2. VerifyPaymentView → GET /api/payments/verify/<reference>/
#      Called after customer pays on Paystack
#      Verifies payment with Paystack API
#      Updates order status to "paid"
# ============================================================

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.conf import settings
from django.utils import timezone

import requests  # For calling Paystack API
import uuid      # For generating unique payment references

from orders.models import Order
from .models import Payment


# ── View 1: Initialize Payment ────────────────────────────────

class InitializePaymentView(APIView):
    """
    Initializes a Paystack payment for an order.
    POST /api/payments/initialize/

    React sends: { order_id: 123 }
    Django returns: { authorization_url: "https://paystack.com/..." }
    React redirects customer to authorization_url to pay
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):

        # Get the order ID from request
        order_id = request.data.get('order_id')

        if not order_id:
            return Response(
                {'error': 'Order ID is required.'},
                status = status.HTTP_400_BAD_REQUEST
            )

        # Find the order
        try:
            order = Order.objects.get(
                id   = order_id,
                user = request.user,
            )
        except Order.DoesNotExist:
            return Response(
                {'error': 'Order not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        # Cannot pay for an already paid order
        if order.is_paid:
            return Response(
                {'error': 'This order has already been paid.'},
                status = status.HTTP_400_BAD_REQUEST
            )

        # Generate a unique payment reference
        # uuid4() creates a random unique identifier
        reference = str(uuid.uuid4()).replace('-', '')[:20]

        # Convert Naira to Kobo (Paystack uses kobo)
        # 1 Naira = 100 Kobo
        amount_in_kobo = int(order.grand_total * 100)

        # Call Paystack API to initialize the payment
        # Paystack docs: https://paystack.com/docs/api/transaction/
        paystack_url = 'https://api.paystack.co/transaction/initialize'

        headers = {
            # Secret key authenticates our request to Paystack
            'Authorization': f'Bearer {settings.PAYSTACK_SECRET_KEY}',
            'Content-Type' : 'application/json',
        }

        payload = {
            'email'    : request.user.email,
            'amount'   : amount_in_kobo,
            'reference': reference,
            # Paystack redirects here after payment
            # Change this URL when deploying to production
            'callback_url': f'http://localhost:3000/payment/verify/{reference}',
        }

        try:
            # Make the API call to Paystack
            response = requests.post(
                paystack_url,
                json    = payload,
                headers = headers,
            )
            response_data = response.json()

        except requests.RequestException as e:
            return Response(
                {'error': 'Could not connect to payment gateway.'},
                status = status.HTTP_503_SERVICE_UNAVAILABLE
            )

        # Check if Paystack accepted the request
        if not response_data.get('status'):
            return Response(
                {'error': response_data.get('message', 'Payment initialization failed.')},
                status = status.HTTP_400_BAD_REQUEST
            )

        # Save the payment record in our database
        Payment.objects.create(
            user      = request.user,
            order     = order,
            reference = reference,
            amount    = order.grand_total,
            email     = request.user.email,
            status    = 'pending',
        )

        # Save reference to the order as well
        order.payment_reference = reference
        order.save()

        # Return the Paystack payment URL to React
        return Response({
            'authorization_url': response_data['data']['authorization_url'],
            'reference'        : reference,
            'amount'           : order.grand_total,
        })


# ── View 2: Verify Payment ────────────────────────────────────

class VerifyPaymentView(APIView):
    """
    Verifies a payment after customer returns from Paystack.
    GET /api/payments/verify/<reference>/

    Called automatically when customer returns from Paystack.
    Django checks with Paystack if payment was successful.
    If successful, marks order as paid.
    """
    permission_classes = [IsAuthenticated]

    def get(self, request, reference):

        # Find the payment record
        try:
            payment = Payment.objects.get(
                reference = reference,
                user      = request.user,
            )
        except Payment.DoesNotExist:
            return Response(
                {'error': 'Payment record not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        # Already verified — return current status
        if payment.status == 'success':
            return Response({
                'status' : 'success',
                'message': 'Payment already verified.',
                'order_id': payment.order.id,
            })

        # Call Paystack API to verify the payment
        verify_url = f'https://api.paystack.co/transaction/verify/{reference}'

        headers = {
            'Authorization': f'Bearer {settings.PAYSTACK_SECRET_KEY}',
        }

        try:
            response      = requests.get(verify_url, headers=headers)
            response_data = response.json()

        except requests.RequestException:
            return Response(
                {'error': 'Could not verify payment. Please try again.'},
                status = status.HTTP_503_SERVICE_UNAVAILABLE
            )

        # Save the raw Paystack response for records
        payment.paystack_response = str(response_data)

        # Check if Paystack confirms payment was successful
        if (response_data.get('status') and
                response_data['data']['status'] == 'success'):

            # Mark payment as successful
            payment.status = 'success'
            payment.save()

            # Mark the order as paid
            order         = payment.order
            order.is_paid = True
            order.status  = 'paid'
            order.paid_at = timezone.now()
            order.save()

            return Response({
                'status'  : 'success',
                'message' : 'Payment verified successfully!',
                'order_id': order.id,
            })

        else:
            # Payment failed
            payment.status = 'failed'
            payment.save()

            return Response(
                {
                    'status' : 'failed',
                    'message': 'Payment verification failed.',
                },
                status = status.HTTP_400_BAD_REQUEST
            )
