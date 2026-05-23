# ============================================================
# products/models.py — Product Database Models
#
# This file contains THREE models:
#   1. Category    — groups products (e.g. Electronics, Clothing)
#   2. Product     — individual product with price, image etc.
#   3. Review      — customer reviews and star ratings
#
# These models form the core of the e-commerce catalogue.
# Admin adds products here → React displays them on the site.
# ============================================================

from django.db import models
from django.core.validators import MinValueValidator, MaxValueValidator

# Import our custom user model for reviews
from django.conf import settings


# ── Model 1: Category ─────────────────────────────────────────
# Groups products into categories for easy browsing
# Examples: Electronics, Clothing, Food, Phones, Books

class Category(models.Model):

    # Category name — shown in navigation and filters
    name        = models.CharField(max_length=200, unique=True)

    # URL-friendly version of the name
    # Example: "Mobile Phones" → "mobile-phones"
    # Used in URLs like /products/mobile-phones/
    slug        = models.SlugField(max_length=200, unique=True)

    # Short description of the category
    description = models.TextField(blank=True, null=True)

    # Category image — shown in category cards
    image       = models.ImageField(
        upload_to = 'categories/',
        blank     = True,
        null      = True,
    )

    # Controls display order in navigation
    order       = models.PositiveIntegerField(default=0)

    # Whether this category is visible on the website
    is_active   = models.BooleanField(default=True)

    class Meta:
        verbose_name        = 'Category'
        verbose_name_plural = 'Categories'
        ordering            = ['order', 'name']

    def __str__(self):
        return self.name


# ── Model 2: Product ──────────────────────────────────────────
# Represents a single product available for purchase
# Each row = one product card shown on the website

class Product(models.Model):

    # ── Basic Information ──

    # Product name — shown as the card heading
    name        = models.CharField(max_length=300)

    # URL-friendly version of the name
    # Example: "iPhone 15 Pro" → "iphone-15-pro"
    slug        = models.SlugField(max_length=300, unique=True)

    # Which category this product belongs to
    # If category is deleted, product remains (SET_NULL)
    category    = models.ForeignKey(
        Category,
        on_delete    = models.SET_NULL,
        null         = True,
        related_name = 'products',  # allows category.products.all()
    )

    # Short description — shown on product card
    short_description = models.CharField(max_length=500)

    # Full description — shown on product detail page
    description = models.TextField()

    # ── Pricing ──

    # Current selling price
    price       = models.DecimalField(
        max_digits    = 10,  # Up to 9,999,999.99
        decimal_places= 2,
    )

    # Original price before discount (optional)
    # If set, shows a strikethrough price on the card
    old_price   = models.DecimalField(
        max_digits    = 10,
        decimal_places= 2,
        blank         = True,
        null          = True,
    )

    # ── Inventory ──

    # How many items are in stock
    # When stock reaches 0, product shows "Out of Stock"
    stock       = models.PositiveIntegerField(default=0)

    # ── Media ──

    # Main product image — shown on card and detail page
    image       = models.ImageField(
        upload_to = 'products/',
        blank     = True,
        null      = True,
    )

    # ── Status ──

    # Whether this product is visible on the website
    is_available = models.BooleanField(default=True)

    # Featured products shown in a special section on homepage
    is_featured  = models.BooleanField(default=False)

    # ── Timestamps ──

    # Set automatically when product is first added
    created_at  = models.DateTimeField(auto_now_add=True)

    # Updates automatically whenever product is edited
    updated_at  = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name        = 'Product'
        verbose_name_plural = 'Products'
        # Show newest products first
        ordering            = ['-created_at']

    def __str__(self):
        return self.name

    @property
    def discount_percentage(self):
        """
        Calculates the discount percentage if old_price is set.
        Example: old_price=10000, price=8000 → 20% off
        """
        if self.old_price and self.old_price > self.price:
            discount = ((self.old_price - self.price) / self.old_price) * 100
            return round(discount)
        return 0

    @property
    def is_in_stock(self):
        """Returns True if product has stock available."""
        return self.stock > 0

    @property
    def average_rating(self):
        """
        Calculates the average star rating from all reviews.
        Returns 0 if no reviews exist.
        """
        reviews = self.reviews.all()
        if reviews.exists():
            total = sum(review.rating for review in reviews)
            return round(total / reviews.count(), 1)
        return 0


# ── Model 3: Review ───────────────────────────────────────────
# Stores customer reviews and star ratings for products

class Review(models.Model):

    # Which product this review is for
    product = models.ForeignKey(
        Product,
        on_delete    = models.CASCADE,  # Delete reviews if product deleted
        related_name = 'reviews',       # allows product.reviews.all()
    )

    # Which user wrote this review
    user    = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete    = models.CASCADE,
        related_name = 'reviews',
    )

    # Star rating between 1 and 5
    rating  = models.PositiveIntegerField(
        validators = [
            MinValueValidator(1),  # Minimum 1 star
            MaxValueValidator(5),  # Maximum 5 stars
        ]
    )

    # Review title — short summary
    title   = models.CharField(max_length=200)

    # Full review text
    comment = models.TextField()

    # When the review was written
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        verbose_name        = 'Review'
        verbose_name_plural = 'Reviews'
        ordering            = ['-created_at']
        # One review per user per product
        unique_together     = ['product', 'user']

    def __str__(self):
        return f"{self.user.get_full_name()} — {self.product.name} ({self.rating}★)"
