# ============================================================
# products/admin.py — Product Admin Configuration
#
# Registers Category, Product and Review in Django Admin
# so you can manage your entire product catalogue from
# the admin panel without touching any code.
# ============================================================

from django.contrib import admin
from .models import Category, Product, Review


# ── Category Admin ────────────────────────────────────────────

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):

    list_display       = ['name', 'slug', 'order', 'is_active']
    list_editable      = ['order', 'is_active']
    list_display_links = ['name']
    prepopulated_fields = {'slug': ('name',)}  # Auto-fills slug from name
    search_fields      = ['name']
    ordering           = ['order']


# ── Product Admin ─────────────────────────────────────────────

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    list_display  = [
        'name',
        'category',
        'price',
        'stock',
        'is_available',
        'is_featured',
        'created_at',
    ]

    list_editable      = ['price', 'stock', 'is_available', 'is_featured']
    list_display_links = ['name']
    list_filter        = ['category', 'is_available', 'is_featured']
    search_fields      = ['name', 'description']
    # Auto-fills slug from product name
    prepopulated_fields = {'slug': ('name',)}
    ordering           = ['-created_at']
    readonly_fields    = ['created_at', 'updated_at']

    fieldsets = [
        ('Basic Information', {
            'fields': (
                'name',
                'slug',
                'category',
                'short_description',
                'description',
            ),
        }),
        ('Pricing & Stock', {
            'fields': (
                'price',
                'old_price',
                'stock',
            ),
        }),
        ('Media', {
            'fields': ('image',),
        }),
        ('Status', {
            'fields': (
                'is_available',
                'is_featured',
            ),
        }),
        ('Timestamps', {
            'fields': (
                'created_at',
                'updated_at',
            ),
        }),
    ]


# ── Review Admin ──────────────────────────────────────────────

@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):

    list_display  = ['product', 'user', 'rating', 'title', 'created_at']
    list_filter   = ['rating', 'created_at']
    search_fields = ['product__name', 'user__email', 'title']
    readonly_fields = ['created_at']
    ordering      = ['-created_at']
