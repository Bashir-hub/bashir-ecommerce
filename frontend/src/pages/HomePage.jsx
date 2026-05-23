// ============================================================
// pages/HomePage.jsx — Home Page
//
// The first page visitors see when they open the website.
// Contains:
//   - Hero banner with call to action
//   - Featured products section
//   - Category cards section
//   - Why choose us section
// ============================================================

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../utils/api";
import ProductCard from "../components/products/ProductCard";
import Spinner from "../components/ui/Spinner";

function HomePage() {
  // Stores featured products from API
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // Stores categories from API
  const [categories, setCategories] = useState([]);

  // Loading state while fetching data
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch featured products and categories when page loads
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch featured products and categories simultaneously
        // Promise.all runs both requests at the same time (faster)
        const [productsRes, categoriesRes] = await Promise.all([
          api.get("/api/products/?featured=true"),
          api.get("/api/products/categories/"),
        ]);

        setFeaturedProducts(productsRes.data);
        setCategories(categoriesRes.data);
      } catch (error) {
        console.error("Failed to fetch home data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ── Styles ──

  const heroStyle = {
    minHeight: "90vh",
    display: "flex",
    alignItems: "center",
    padding: "8rem 5vw 4rem",
    background: "linear-gradient(135deg, #0A0A0A 0%, #111 100%)",
    position: "relative",
    overflow: "hidden",
  };

  // Decorative background circle
  const circleBgStyle = {
    position: "absolute",
    width: "600px",
    height: "600px",
    borderRadius: "50%",
    background: "rgba(255,92,0,0.06)",
    filter: "blur(80px)",
    top: "-100px",
    right: "-100px",
    pointerEvents: "none",
  };

  const heroContentStyle = {
    maxWidth: "650px",
    position: "relative",
    zIndex: 2,
  };

  const heroBadgeStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: "8px",
    background: "rgba(255,92,0,0.12)",
    border: "1px solid rgba(255,92,0,0.3)",
    color: "#FF5C00",
    fontSize: "0.72rem",
    fontWeight: 600,
    padding: "0.45rem 1.1rem",
    borderRadius: "40px",
    marginBottom: "1.8rem",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
  };

  const heroH1Style = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(2.5rem, 6vw, 4rem)",
    fontWeight: 800,
    lineHeight: 1.08,
    letterSpacing: "-0.03em",
    marginBottom: "1.4rem",
    color: "#F0EDE6",
  };

  const heroSubStyle = {
    fontSize: "1.05rem",
    color: "#888",
    lineHeight: 1.8,
    marginBottom: "2.4rem",
    maxWidth: "500px",
  };

  const heroBtnsStyle = {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
  };

  const sectionStyle = {
    padding: "5rem 5vw",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const sectionHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "2.5rem",
    flexWrap: "wrap",
    gap: "1rem",
  };

  const sectionTagStyle = {
    fontSize: "0.72rem",
    color: "#FF5C00",
    textTransform: "uppercase",
    letterSpacing: "0.12em",
    fontWeight: 600,
    marginBottom: "0.5rem",
    display: "block",
  };

  const sectionTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: "#F0EDE6",
  };

  const viewAllStyle = {
    fontSize: "0.85rem",
    color: "#FF5C00",
    textDecoration: "none",
    fontWeight: 600,
    border: "1px solid rgba(255,92,0,0.3)",
    padding: "0.5rem 1.2rem",
    borderRadius: "40px",
    transition: "all 0.2s",
  };

  const productsGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "1.2rem",
  };

  const categoriesGridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "1rem",
  };

  const categoryCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "14px",
    padding: "1.5rem",
    textDecoration: "none",
    color: "inherit",
    transition: "border-color 0.2s, transform 0.2s",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
    textAlign: "center",
  };

  // Features section data
  const features = [
    {
      icon: "🚀",
      title: "Fast Delivery",
      desc: "Get your orders delivered quickly across Nigeria.",
    },
    {
      icon: "🔒",
      title: "Secure Payment",
      desc: "Pay safely with Paystack — trusted by millions.",
    },
    {
      icon: "↩️",
      title: "Easy Returns",
      desc: "30-day return policy on all eligible products.",
    },
    {
      icon: "💬",
      title: "24/7 Support",
      desc: "Our team is always here to help you.",
    },
  ];

  return (
    <div>
      <style>{`
        .hero-btn-primary:hover  { opacity: 0.88 !important; transform: translateY(-2px) !important; }
        .hero-btn-outline:hover  { background: rgba(255,92,0,0.1) !important; }
        .category-card:hover     { border-color: rgba(255,92,0,0.45) !important; transform: translateY(-3px) !important; }
        .view-all-btn:hover      { background: rgba(255,92,0,0.1) !important; }
      `}</style>

      {/* ── Hero Section ── */}
      <section style={heroStyle}>
        <div style={circleBgStyle} />

        <div style={heroContentStyle}>
          <div style={heroBadgeStyle}>🛍️ Welcome to ShopHub</div>

          <h1 style={heroH1Style}>
            Shop Everything
            <br />
            <span style={{ color: "#FF5C00" }}>You Need</span>
            <br />
            In One Place
          </h1>

          <p style={heroSubStyle}>
            Discover thousands of quality products across all categories. Fast
            delivery, secure payments, and excellent customer service.
          </p>

          <div style={heroBtnsStyle}>
            <Link
              to="/products"
              className="hero-btn-primary"
              style={{
                background: "#FF5C00",
                color: "#fff",
                padding: "0.9rem 2.2rem",
                borderRadius: "40px",
                fontWeight: 600,
                fontSize: "0.92rem",
                textDecoration: "none",
                transition: "all 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Shop Now →
            </Link>
            <Link
              to="/products?featured=true"
              className="hero-btn-outline"
              style={{
                background: "transparent",
                color: "#ddd",
                padding: "0.9rem 2.2rem",
                borderRadius: "40px",
                fontWeight: 500,
                fontSize: "0.92rem",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.2)",
                transition: "all 0.2s",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              Featured Items
            </Link>
          </div>
        </div>
      </section>

      {/* ── Categories Section ── */}
      {categories.length > 0 && (
        <div style={{ background: "#0D0D0D", padding: "4rem 5vw" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div style={sectionHeaderStyle}>
              <div>
                <span style={sectionTagStyle}>Browse By</span>
                <h2 style={sectionTitleStyle}>Shop by Category</h2>
              </div>
              <Link
                to="/products"
                className="view-all-btn"
                style={viewAllStyle}
              >
                View All
              </Link>
            </div>

            <div style={categoriesGridStyle}>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/products?category=${cat.slug}`}
                  className="category-card"
                  style={categoryCardStyle}
                >
                  {/* Category image or emoji */}
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                        borderRadius: "10px",
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: "2.5rem" }}>🏷️</span>
                  )}
                  <div
                    style={{
                      fontFamily: "'Syne',sans-serif",
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "#F0EDE6",
                    }}
                  >
                    {cat.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "#555" }}>
                    {cat.product_count} products
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── Featured Products Section ── */}
      <div style={sectionStyle}>
        <div style={sectionHeaderStyle}>
          <div>
            <span style={sectionTagStyle}>Hand Picked</span>
            <h2 style={sectionTitleStyle}>Featured Products</h2>
          </div>
          <Link
            to="/products?featured=true"
            className="view-all-btn"
            style={viewAllStyle}
          >
            View All
          </Link>
        </div>

        {loading ? (
          <Spinner />
        ) : featuredProducts.length > 0 ? (
          <div style={productsGridStyle}>
            {featuredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: "center", color: "#444", padding: "3rem" }}>
            <p>No featured products yet. Add some in the admin panel!</p>
          </div>
        )}
      </div>

      {/* ── Why Choose Us Section ── */}
      <div style={{ background: "#0D0D0D", padding: "4rem 5vw" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3rem" }}>
            <span style={sectionTagStyle}>Why ShopHub</span>
            <h2 style={sectionTitleStyle}>Why Shop With Us?</h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "1.5rem",
            }}
          >
            {features.map((f) => (
              <div
                key={f.title}
                style={{
                  background: "#111",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "14px",
                  padding: "1.8rem",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                  {f.icon}
                </div>
                <div
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    fontWeight: 700,
                    marginBottom: "0.5rem",
                    color: "#F0EDE6",
                  }}
                >
                  {f.title}
                </div>
                <div
                  style={{
                    fontSize: "0.83rem",
                    color: "#666",
                    lineHeight: 1.7,
                  }}
                >
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomePage;
