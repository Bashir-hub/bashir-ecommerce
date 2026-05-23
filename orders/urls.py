# ============================================================
# orders/urls.py — Order URL Routes
# ============================================================

from django.urls import path
from .views import (
    CreateOrderView,
    OrderListView,
    OrderDetailView,
    CancelOrderView,
)

urlpatterns = [

    # Create a new order from cart
    path('create/', CreateOrderView.as_view(), name='order-create'),

    # List all orders for logged-in user
    path('', OrderListView.as_view(), name='order-list'),

    # Single order detail
    path('<int:pk>/', OrderDetailView.as_view(), name='order-detail'),

    # Cancel an order
    path('<int:pk>/cancel/', CancelOrderView.as_view(), name='order-cancel'),

]
