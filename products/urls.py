# ============================================================
# products/urls.py — Product URL Routes
# ============================================================

from django.urls import path
from .views import (
    CategoryListView,
    ProductListView,
    ProductDetailView,
    ProductReviewView,
)

urlpatterns = [

    # List all categories
    # GET /api/products/categories/
    path(
        'categories/',
        CategoryListView.as_view(),
        name = 'category-list',
    ),

    # List all products (with optional filters)
    # GET /api/products/
    # GET /api/products/?category=electronics&search=phone
    path(
        '',
        ProductListView.as_view(),
        name = 'product-list',
    ),

    # Single product detail
    # GET /api/products/iphone-15-pro/
    path(
        '<slug:slug>/',
        ProductDetailView.as_view(),
        name = 'product-detail',
    ),

    # Product reviews
    # GET  /api/products/iphone-15-pro/reviews/
    # POST /api/products/iphone-15-pro/reviews/
    path(
        '<slug:slug>/reviews/',
        ProductReviewView.as_view(),
        name = 'product-reviews',
    ),

]
