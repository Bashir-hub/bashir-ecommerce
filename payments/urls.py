# ============================================================
# payments/urls.py — Payment URL Routes
# ============================================================

from django.urls import path
from .views import InitializePaymentView, VerifyPaymentView

urlpatterns = [

    # Initialize a new payment
    # POST /api/payments/initialize/
    path(
        'initialize/',
        InitializePaymentView.as_view(),
        name = 'payment-initialize',
    ),

    # Verify payment after returning from Paystack
    # GET /api/payments/verify/abc123ref/
    path(
        'verify/<str:reference>/',
        VerifyPaymentView.as_view(),
        name = 'payment-verify',
    ),

]
