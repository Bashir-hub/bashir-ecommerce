# ============================================================
# orders/views.py — Order API Views
#
# Endpoints:
#   POST /api/orders/create/      → create a new order
#   GET  /api/orders/             → list user's orders
#   GET  /api/orders/<id>/        → single order detail
#   PUT  /api/orders/<id>/cancel/ → cancel an order
# ============================================================

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from django.utils import timezone

from products.models import Product
from .models import Order, OrderItem
from .serializers import OrderSerializer, CreateOrderSerializer

# Standard delivery fee in Naira
DELIVERY_FEE = 1500


# ── View 1: Create Order ──────────────────────────────────────

class CreateOrderView(APIView):
    """
    Creates a new order from the cart items.
    Called when customer clicks "Place Order" at checkout.
    POST /api/orders/create/
    """
    permission_classes = [IsAuthenticated]

    def post(self, request):
        """
        React sends:
        {
            delivery_name: "John Doe",
            delivery_address: "123 Main St",
            ...
            items: [
                {product_id: 1, quantity: 2},
                {product_id: 3, quantity: 1},
            ]
        }
        """
        serializer = CreateOrderSerializer(data=request.data)

        if not serializer.is_valid():
            return Response(
                serializer.errors,
                status = status.HTTP_400_BAD_REQUEST
            )

        data  = serializer.validated_data
        items = data.pop('items')

        # Validate all items and calculate total
        order_items = []
        total_price = 0

        for item in items:
            # Get the product from database
            try:
                product = Product.objects.get(
                    id           = item['product_id'],
                    is_available = True,
                )
            except Product.DoesNotExist:
                return Response(
                    {'error': f"Product {item['product_id']} not found."},
                    status = status.HTTP_400_BAD_REQUEST
                )

            quantity = int(item.get('quantity', 1))

            # Check if enough stock is available
            if product.stock < quantity:
                return Response(
                    {
                        'error': f"Only {product.stock} units of "
                                 f"'{product.name}' available."
                    },
                    status = status.HTTP_400_BAD_REQUEST
                )

            # Add to total price
            total_price += product.price * quantity

            # Store item details for later
            order_items.append({
                'product' : product,
                'name'    : product.name,
                'quantity': quantity,
                'price'   : product.price,
            })

        # Create the order
        order = Order.objects.create(
            user        = request.user,
            total_price = total_price,
            delivery_fee= DELIVERY_FEE,
            **data,
        )

        # Create order items and reduce stock
        for item_data in order_items:
            product = item_data.pop('product')

            # Create the order item
            OrderItem.objects.create(order=order, **item_data)

            # Reduce product stock
            product.stock -= item_data['quantity']
            product.save()

        # Return the created order
        return Response(
            OrderSerializer(order).data,
            status = status.HTTP_201_CREATED
        )


# ── View 2: Order List ────────────────────────────────────────

class OrderListView(APIView):
    """
    Returns all orders for the logged-in user.
    GET /api/orders/
    """
    permission_classes = [IsAuthenticated]

    def get(self, request):
        # Only show orders belonging to the current user
        orders     = Order.objects.filter(user=request.user)
        serializer = OrderSerializer(orders, many=True)
        return Response(serializer.data)


# ── View 3: Order Detail ──────────────────────────────────────

class OrderDetailView(APIView):
    """
    Returns full details of a single order.
    GET /api/orders/<id>/
    """
    permission_classes = [IsAuthenticated]

    def get(self, request, pk):
        try:
            # Only allow users to see their own orders
            order = Order.objects.get(id=pk, user=request.user)
        except Order.DoesNotExist:
            return Response(
                {'error': 'Order not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        serializer = OrderSerializer(order)
        return Response(serializer.data)


# ── View 4: Cancel Order ──────────────────────────────────────

class CancelOrderView(APIView):
    """
    Cancels an order if it is still pending.
    PUT /api/orders/<id>/cancel/
    """
    permission_classes = [IsAuthenticated]

    def put(self, request, pk):
        try:
            order = Order.objects.get(id=pk, user=request.user)
        except Order.DoesNotExist:
            return Response(
                {'error': 'Order not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        # Can only cancel pending orders
        if order.status != 'pending':
            return Response(
                {
                    'error': f"Cannot cancel order with status "
                             f"'{order.get_status_display()}'."
                },
                status = status.HTTP_400_BAD_REQUEST
            )

        # Cancel the order
        order.status = 'cancelled'
        order.save()

        # Restore product stock
        for item in order.items.all():
            if item.product:
                item.product.stock += item.quantity
                item.product.save()

        return Response(
            {'message': 'Order cancelled successfully.'}
        )
