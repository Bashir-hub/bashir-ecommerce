# ============================================================
# products/serializers.py — Product Data Serializers
#
# THREE serializers:
#   1. CategorySerializer → converts Category to JSON
#   2. ProductSerializer  → converts Product to JSON
#   3. ReviewSerializer   → converts Review to JSON
# ============================================================

from rest_framework import serializers
from .models import Category, Product, Review


# ── Serializer 1: Category ────────────────────────────────────

class CategorySerializer(serializers.ModelSerializer):

    # Count how many products are in this category
    # SerializerMethodField lets us add custom computed fields
    product_count = serializers.SerializerMethodField()

    class Meta:
        model  = Category
        fields = [
            'id',
            'name',
            'slug',
            'description',
            'image',
            'order',
            'product_count',
        ]

    def get_product_count(self, obj):
        """Returns number of available products in this category."""
        return obj.products.filter(is_available=True).count()


# ── Serializer 2: Review ──────────────────────────────────────

class ReviewSerializer(serializers.ModelSerializer):

    # Show reviewer's full name instead of just their ID
    reviewer_name = serializers.SerializerMethodField()

    class Meta:
        model  = Review
        fields = [
            'id',
            'reviewer_name',
            'rating',
            'title',
            'comment',
            'created_at',
        ]
        # These are set automatically — React cannot set them
        read_only_fields = ['id', 'created_at', 'reviewer_name']

    def get_reviewer_name(self, obj):
        """Returns the reviewer's full name."""
        return obj.user.get_full_name()


# ── Serializer 3: Product ─────────────────────────────────────

class ProductSerializer(serializers.ModelSerializer):

    # Include full category details instead of just the ID
    category       = CategorySerializer(read_only=True)

    # Include all reviews for this product
    reviews        = ReviewSerializer(many=True, read_only=True)

    # Custom computed fields from model properties
    discount_percentage = serializers.ReadOnlyField()
    is_in_stock         = serializers.ReadOnlyField()
    average_rating      = serializers.ReadOnlyField()

    # Build full image URL
    image_url = serializers.SerializerMethodField()

    class Meta:
        model  = Product
        fields = [
            'id',
            'name',
            'slug',
            'category',
            'short_description',
            'description',
            'price',
            'old_price',
            'discount_percentage',
            'stock',
            'is_in_stock',
            'image',
            'image_url',
            'is_available',
            'is_featured',
            'average_rating',
            'reviews',
            'created_at',
        ]

    def get_image_url(self, obj):
        """Build the full image URL for React to display."""
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
        return None


# ── Serializer 4: Product List (lightweight) ──────────────────
# Used for listing many products — excludes heavy fields
# like full description and all reviews for better performance

class ProductListSerializer(serializers.ModelSerializer):

    # Only include category name for the list view
    category_name  = serializers.CharField(
        source = 'category.name',
        read_only = True,
    )

    # Custom computed fields
    discount_percentage = serializers.ReadOnlyField()
    is_in_stock         = serializers.ReadOnlyField()
    average_rating      = serializers.ReadOnlyField()
    image_url           = serializers.SerializerMethodField()

    class Meta:
        model  = Product
        fields = [
            'id',
            'name',
            'slug',
            'category_name',
            'short_description',
            'price',
            'old_price',
            'discount_percentage',
            'is_in_stock',
            'image_url',
            'is_featured',
            'average_rating',
        ]

    def get_image_url(self, obj):
        """Build the full image URL for React to display."""
        if obj.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.image.url)
        return None
