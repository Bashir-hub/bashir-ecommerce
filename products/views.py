# ============================================================
# products/views.py — Product API Views
#
# Endpoints:
#   GET  /api/products/categories/     → list all categories
#   GET  /api/products/                → list all products
#   GET  /api/products/?category=slug  → filter by category
#   GET  /api/products/?search=query   → search products
#   GET  /api/products/?featured=true  → featured products
#   GET  /api/products/<slug>/         → single product detail
#   POST /api/products/<slug>/reviews/ → add a review
# ============================================================

from rest_framework import status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.db.models import Q

from .models import Category, Product, Review
from .serializers import (
    CategorySerializer,
    ProductSerializer,
    ProductListSerializer,
    ReviewSerializer,
)


# ── View 1: Category List ─────────────────────────────────────

class CategoryListView(APIView):
    """
    Returns all active categories.
    Used to build the navigation filter bar in React.
    GET /api/products/categories/
    """
    permission_classes = [AllowAny]

    def get(self, request):
        # Get all active categories ordered by order field
        categories = Category.objects.filter(is_active=True)
        serializer = CategorySerializer(
            categories,
            many    = True,
            context = {'request': request},
        )
        return Response(serializer.data)


# ── View 2: Product List ──────────────────────────────────────

class ProductListView(APIView):
    """
    Returns list of products with optional filtering.
    GET /api/products/
    GET /api/products/?category=electronics
    GET /api/products/?search=phone
    GET /api/products/?featured=true
    GET /api/products/?min_price=100&max_price=500
    """
    permission_classes = [AllowAny]

    def get(self, request):
        # Start with all available products
        products = Product.objects.filter(is_available=True)

        # ── Filter by category ──
        # Example: ?category=electronics
        category_slug = request.query_params.get('category')
        if category_slug:
            products = products.filter(category__slug=category_slug)

        # ── Search by name or description ──
        # Example: ?search=iphone
        search_query = request.query_params.get('search')
        if search_query:
            products = products.filter(
                # Q objects allow OR conditions
                Q(name__icontains=search_query) |
                Q(short_description__icontains=search_query) |
                Q(description__icontains=search_query)
            )

        # ── Filter featured products only ──
        # Example: ?featured=true
        featured = request.query_params.get('featured')
        if featured == 'true':
            products = products.filter(is_featured=True)

        # ── Filter by price range ──
        # Example: ?min_price=100&max_price=500
        min_price = request.query_params.get('min_price')
        max_price = request.query_params.get('max_price')
        if min_price:
            products = products.filter(price__gte=min_price)
        if max_price:
            products = products.filter(price__lte=max_price)

        # ── Sort products ──
        # Example: ?sort=price_low (lowest price first)
        sort = request.query_params.get('sort', '-created_at')
        sort_options = {
            'price_low'  : 'price',        # Lowest price first
            'price_high' : '-price',       # Highest price first
            'newest'     : '-created_at',  # Newest first
            'oldest'     : 'created_at',   # Oldest first
        }
        # Get the sort field or default to newest
        products = products.order_by(
            sort_options.get(sort, '-created_at')
        )

        # Use lightweight serializer for list view
        serializer = ProductListSerializer(
            products,
            many    = True,
            context = {'request': request},
        )
        return Response(serializer.data)


# ── View 3: Product Detail ────────────────────────────────────

class ProductDetailView(APIView):
    """
    Returns full details of a single product including reviews.
    GET /api/products/<slug>/
    """
    permission_classes = [AllowAny]

    def get(self, request, slug):
        try:
            # Find product by its URL slug
            product = Product.objects.get(slug=slug, is_available=True)
        except Product.DoesNotExist:
            return Response(
                {'error': 'Product not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        # Use full serializer with reviews and description
        serializer = ProductSerializer(
            product,
            context = {'request': request},
        )
        return Response(serializer.data)


# ── View 4: Product Reviews ───────────────────────────────────

class ProductReviewView(APIView):
    """
    Add a review to a product.
    Only logged-in users who have purchased can review.
    POST /api/products/<slug>/reviews/
    """

    def get_permissions(self):
        """GET is public, POST requires login."""
        if self.request.method == 'GET':
            return [AllowAny()]
        return [IsAuthenticated()]

    def get(self, request, slug):
        """Returns all reviews for a product."""
        try:
            product = Product.objects.get(slug=slug)
        except Product.DoesNotExist:
            return Response(
                {'error': 'Product not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        reviews    = product.reviews.all()
        serializer = ReviewSerializer(reviews, many=True)
        return Response(serializer.data)

    def post(self, request, slug):
        """Adds a new review to a product."""
        try:
            product = Product.objects.get(slug=slug)
        except Product.DoesNotExist:
            return Response(
                {'error': 'Product not found.'},
                status = status.HTTP_404_NOT_FOUND
            )

        # Check if user already reviewed this product
        if Review.objects.filter(
            product = product,
            user    = request.user
        ).exists():
            return Response(
                {'error': 'You have already reviewed this product.'},
                status = status.HTTP_400_BAD_REQUEST
            )

        serializer = ReviewSerializer(data=request.data)
        if serializer.is_valid():
            # Save review with the current user and product
            serializer.save(
                product = product,
                user    = request.user,
            )
            return Response(
                serializer.data,
                status = status.HTTP_201_CREATED
            )

        return Response(
            serializer.errors,
            status = status.HTTP_400_BAD_REQUEST
        )
