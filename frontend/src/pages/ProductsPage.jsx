// ============================================================
// pages/ProductsPage.jsx — Products Listing Page
//
// Shows all products with filtering and sorting options.
// URL: /products
// URL: /products?category=electronics
// URL: /products?search=phone
// URL: /products?featured=true
// ============================================================

import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import api from "../utils/api";
import ProductCard from "../components/products/ProductCard";
import Spinner from "../components/ui/Spinner";

function ProductsPage() {
  // Read URL query parameters
  // Example: /products?category=electronics&sort=price_low
  const [searchParams, setSearchParams] = useSearchParams();

  // Products fetched from API
  const [products, setProducts] = useState([]);

  // All categories for the filter sidebar
  const [categories, setCategories] = useState([]);

  // Loading state
  const [loading, setLoading] = useState(true);

  // Current active filters
  const [filters, setFilters] = useState({
    category: searchParams.get("category") || "",
    search: searchParams.get("search") || "",
    featured: searchParams.get("featured") || "",
    sort: searchParams.get("sort") || "newest",
    min_price: searchParams.get("min_price") || "",
    max_price: searchParams.get("max_price") || "",
  });

  // Fetch categories once on mount
  useEffect(() => {
    api
      .get("/api/products/categories/")
      .then((res) => setCategories(res.data))
      .catch(console.error);
  }, []);

  // Fetch products whenever filters change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);

      try {
        // Build query string from active filters
        const params = new URLSearchParams();
        if (filters.category) params.set("category", filters.category);
        if (filters.search) params.set("search", filters.search);
        if (filters.featured) params.set("featured", filters.featured);
        if (filters.sort) params.set("sort", filters.sort);
        if (filters.min_price) params.set("min_price", filters.min_price);
        if (filters.max_price) params.set("max_price", filters.max_price);

        const response = await api.get(`/api/products/?${params.toString()}`);
        setProducts(response.data);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [filters]);

  // Update a single filter value
  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Clear all active filters
  const clearFilters = () => {
    setFilters({
      category: "",
      search: "",
      featured: "",
      sort: "newest",
      min_price: "",
      max_price: "",
    });
  };

  // ── Styles ──

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "1300px",
    margin: "0 auto",
  };

  const layoutStyle = {
    display: "grid",
    gridTemplateColumns: "220px 1fr",
    gap: "2rem",
    alignItems: "start",
  };

  const sidebarStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "14px",
    padding: "1.5rem",
    position: "sticky",
    top: "90px",
  };

  const sidebarTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.85rem",
    fontWeight: 700,
    color: "#FF5C00",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    marginBottom: "1rem",
    display: "block",
  };

  const filterBtnStyle = (active) => ({
    display: "block",
    width: "100%",
    textAlign: "left",
    background: active ? "rgba(255,92,0,0.12)" : "transparent",
    border: active ? "1px solid rgba(255,92,0,0.3)" : "1px solid transparent",
    color: active ? "#FF5C00" : "#777",
    padding: "0.5rem 0.8rem",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "0.83rem",
    marginBottom: "4px",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.2s",
  });

  const sortSelectStyle = {
    width: "100%",
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    padding: "0.5rem 0.8rem",
    color: "#ddd",
    fontSize: "0.83rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    marginBottom: "1rem",
  };

  const priceInputStyle = {
    width: "100%",
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "8px",
    padding: "0.5rem 0.8rem",
    color: "#ddd",
    fontSize: "0.83rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    marginBottom: "6px",
  };

  const productsGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))",
    gap: "1.2rem",
  };

  const headerStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
    flexWrap: "wrap",
    gap: "1rem",
  };

  return (
    <div style={pageStyle}>
      {/* Page heading */}
      <div style={{ marginBottom: "2rem" }}>
        <span
          style={{
            fontSize: "0.72rem",
            color: "#FF5C00",
            textTransform: "uppercase",
            letterSpacing: "0.12em",
            fontWeight: 600,
          }}
        >
          Our Store
        </span>
        <h1
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "clamp(1.8rem,4vw,2.5rem)",
            fontWeight: 800,
            color: "#F0EDE6",
            marginTop: "4px",
          }}
        >
          All Products
        </h1>
      </div>

      <div style={layoutStyle}>
        {/* ── Sidebar Filters ── */}
        <aside style={sidebarStyle}>
          {/* Categories filter */}
          <span style={sidebarTitleStyle}>Categories</span>

          {/* "All" button */}
          <button
            style={filterBtnStyle(!filters.category)}
            onClick={() => updateFilter("category", "")}
          >
            All Products
          </button>

          {/* Category buttons */}
          {categories.map((cat) => (
            <button
              key={cat.id}
              style={filterBtnStyle(filters.category === cat.slug)}
              onClick={() => updateFilter("category", cat.slug)}
            >
              {cat.name} ({cat.product_count})
            </button>
          ))}

          {/* Divider */}
          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.05)",
              margin: "1rem 0",
            }}
          />

          {/* Sort filter */}
          <span style={sidebarTitleStyle}>Sort By</span>
          <select
            style={sortSelectStyle}
            value={filters.sort}
            onChange={(e) => updateFilter("sort", e.target.value)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="price_low">Price: Low to High</option>
            <option value="price_high">Price: High to Low</option>
          </select>

          {/* Price range filter */}
          <span style={sidebarTitleStyle}>Price Range (₦)</span>
          <input
            type="number"
            placeholder="Min price"
            value={filters.min_price}
            onChange={(e) => updateFilter("min_price", e.target.value)}
            style={priceInputStyle}
          />
          <input
            type="number"
            placeholder="Max price"
            value={filters.max_price}
            onChange={(e) => updateFilter("max_price", e.target.value)}
            style={priceInputStyle}
          />

          {/* Clear filters button */}
          <button
            onClick={clearFilters}
            style={{
              width: "100%",
              background: "transparent",
              border: "1px solid rgba(255,255,255,0.1)",
              color: "#666",
              borderRadius: "8px",
              padding: "0.5rem",
              cursor: "pointer",
              fontSize: "0.8rem",
              marginTop: "0.5rem",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Clear Filters
          </button>
        </aside>

        {/* ── Products Grid ── */}
        <div>
          {/* Results header */}
          <div style={headerStyle}>
            <p style={{ fontSize: "0.88rem", color: "#666" }}>
              {loading ? "Loading..." : `${products.length} products found`}
            </p>

            {/* Active search indicator */}
            {filters.search && (
              <span
                style={{
                  background: "rgba(255,92,0,0.1)",
                  border: "1px solid rgba(255,92,0,0.3)",
                  color: "#FF5C00",
                  fontSize: "0.78rem",
                  padding: "4px 12px",
                  borderRadius: "20px",
                }}
              >
                Search: "{filters.search}"
              </span>
            )}
          </div>

          {/* Products */}
          {loading ? (
            <Spinner />
          ) : products.length > 0 ? (
            <div style={productsGridStyle}>
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            // Empty state
            <div
              style={{
                textAlign: "center",
                color: "#444",
                padding: "4rem 2rem",
                background: "#111",
                borderRadius: "14px",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>🔍</div>
              <p
                style={{
                  fontSize: "1rem",
                  color: "#666",
                  marginBottom: "1rem",
                }}
              >
                No products found matching your filters.
              </p>
              <button
                onClick={clearFilters}
                style={{
                  background: "#FF5C00",
                  color: "#fff",
                  border: "none",
                  borderRadius: "40px",
                  padding: "0.6rem 1.5rem",
                  cursor: "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductsPage;
