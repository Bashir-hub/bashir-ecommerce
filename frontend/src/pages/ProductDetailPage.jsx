// ============================================================
// pages/ProductDetailPage.jsx — Single Product Detail Page
//
// Shows full product information including:
//   - Large product image
//   - Name, price, description
//   - Add to cart button with quantity selector
//   - Customer reviews section
// URL: /products/:slug
// ============================================================

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice, renderStars, formatDate } from "../utils/helpers";
import Spinner from "../components/ui/Spinner";
import Toast from "../components/ui/Toast";

function ProductDetailPage() {
  // Get product slug from URL
  // Example: /products/iphone-15-pro → slug = "iphone-15-pro"
  const { slug } = useParams();

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn } = useAuth();

  // Product data from API
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Quantity selector value
  const [quantity, setQuantity] = useState(1);

  // Toast notification state
  const [toast, setToast] = useState(null);

  // Review form state
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: "",
    comment: "",
  });
  const [reviewLoading, setReviewLoading] = useState(false);

  // Fetch product on page load
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/api/products/${slug}/`);
        setProduct(response.data);
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  // Handle add to cart
  const handleAddToCart = () => {
    addToCart(product, quantity);
    setToast({ message: `${product.name} added to cart!`, type: "success" });
  };

  // Handle review form submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      navigate("/login");
      return;
    }

    setReviewLoading(true);
    try {
      await api.post(`/api/products/${slug}/reviews/`, reviewForm);

      // Refresh product to show new review
      const response = await api.get(`/api/products/${slug}/`);
      setProduct(response.data);

      // Reset form
      setReviewForm({ rating: 5, title: "", comment: "" });
      setToast({ message: "Review submitted successfully!", type: "success" });
    } catch (err) {
      setToast({
        message: err.response?.data?.error || "Failed to submit review.",
        type: "error",
      });
    } finally {
      setReviewLoading(false);
    }
  };

  if (loading)
    return (
      <div style={{ paddingTop: "80px" }}>
        <Spinner />
      </div>
    );

  if (error)
    return (
      <div
        style={{
          paddingTop: "80px",
          textAlign: "center",
          color: "#666",
          padding: "5rem",
        }}
      >
        <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>😕</div>
        <p>{error}</p>
      </div>
    );

  // ── Styles ──

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "1200px",
    margin: "0 auto",
  };

  const productGridStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "4rem",
    marginBottom: "5rem",
    alignItems: "start",
  };

  const imgContainerStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    overflow: "hidden",
    aspectRatio: "1/1",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "5rem",
  };

  const infoStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "1.2rem",
  };

  const categoryTagStyle = {
    display: "inline-block",
    fontSize: "0.72rem",
    color: "#FF5C00",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontWeight: 600,
    background: "rgba(255,92,0,0.1)",
    border: "1px solid rgba(255,92,0,0.3)",
    padding: "4px 12px",
    borderRadius: "20px",
  };

  const productNameStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
    fontWeight: 800,
    letterSpacing: "-0.02em",
    color: "#F0EDE6",
    lineHeight: 1.2,
  };

  const priceRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  };

  const priceStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "2rem",
    fontWeight: 800,
    color: "#FF5C00",
  };

  const oldPriceStyle = {
    fontSize: "1.1rem",
    color: "#555",
    textDecoration: "line-through",
  };

  const discountBadgeStyle = {
    background: "#FF5C00",
    color: "#fff",
    fontSize: "0.75rem",
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: "20px",
  };

  const stockStyle = {
    fontSize: "0.85rem",
    color: product.is_in_stock ? "#1DBF73" : "#FF4444",
    fontWeight: 600,
  };

  const descStyle = {
    fontSize: "0.93rem",
    color: "#888",
    lineHeight: 1.85,
  };

  const qtyRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    flexWrap: "wrap",
  };

  const qtyControlStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "40px",
    padding: "4px 8px",
  };

  const qtyBtnStyle = {
    width: "30px",
    height: "30px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    border: "none",
    color: "#ddd",
    cursor: "pointer",
    fontSize: "1.1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif",
  };

  const addBtnStyle = {
    background: product.is_in_stock ? "#FF5C00" : "#333",
    color: "#fff",
    border: "none",
    borderRadius: "40px",
    padding: "0.85rem 2.2rem",
    fontSize: "0.95rem",
    fontWeight: 700,
    cursor: product.is_in_stock ? "pointer" : "not-allowed",
    fontFamily: "'DM Sans', sans-serif",
    transition: "opacity 0.2s",
    flex: 1,
  };

  const reviewCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "12px",
    padding: "1.4rem",
    marginBottom: "1rem",
  };

  const inputStyle = {
    width: "100%",
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#F0EDE6",
    fontSize: "0.9rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    marginBottom: "1rem",
  };

  return (
    <div style={pageStyle}>
      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* ── Product Detail Grid ── */}
      <div style={productGridStyle}>
        {/* Product Image */}
        <div style={imgContainerStyle}>
          {product.image_url ? (
            <img
              src={product.image_url}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            "🛍️"
          )}
        </div>

        {/* Product Info */}
        <div style={infoStyle}>
          {/* Category tag */}
          <span style={categoryTagStyle}>{product.category?.name}</span>

          {/* Product name */}
          <h1 style={productNameStyle}>{product.name}</h1>

          {/* Rating */}
          {product.average_rating > 0 && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ color: "#FFB800", fontSize: "1rem" }}>
                {renderStars(product.average_rating)}
              </span>
              <span style={{ fontSize: "0.83rem", color: "#666" }}>
                {product.average_rating} ({product.reviews?.length} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div style={priceRowStyle}>
            <span style={priceStyle}>{formatPrice(product.price)}</span>
            {product.old_price && (
              <span style={oldPriceStyle}>
                {formatPrice(product.old_price)}
              </span>
            )}
            {product.discount_percentage > 0 && (
              <span style={discountBadgeStyle}>
                -{product.discount_percentage}% OFF
              </span>
            )}
          </div>

          {/* Stock status */}
          <div style={stockStyle}>
            {product.is_in_stock
              ? `✓ In Stock (${product.stock} available)`
              : "✗ Out of Stock"}
          </div>

          {/* Description */}
          <p style={descStyle}>{product.description}</p>

          {/* Quantity + Add to Cart */}
          {product.is_in_stock && (
            <div style={qtyRowStyle}>
              {/* Quantity selector */}
              <div style={qtyControlStyle}>
                <button
                  style={qtyBtnStyle}
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  −
                </button>
                <span
                  style={{
                    fontWeight: 700,
                    color: "#F0EDE6",
                    minWidth: "24px",
                    textAlign: "center",
                  }}
                >
                  {quantity}
                </span>
                <button
                  style={qtyBtnStyle}
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                >
                  +
                </button>
              </div>

              {/* Add to cart */}
              <button style={addBtnStyle} onClick={handleAddToCart}>
                🛒 Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Reviews Section ── */}
      <div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1.5rem",
            fontWeight: 800,
            color: "#F0EDE6",
            marginBottom: "2rem",
            letterSpacing: "-0.02em",
          }}
        >
          Customer Reviews ({product.reviews?.length || 0})
        </h2>

        {/* Existing reviews */}
        {product.reviews?.length > 0 ? (
          product.reviews.map((review) => (
            <div key={review.id} style={reviewCardStyle}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "8px",
                }}
              >
                <div>
                  <span
                    style={{
                      fontWeight: 700,
                      color: "#F0EDE6",
                      fontSize: "0.9rem",
                    }}
                  >
                    {review.reviewer_name}
                  </span>
                  <span style={{ color: "#FFB800", marginLeft: "10px" }}>
                    {renderStars(review.rating)}
                  </span>
                </div>
                <span style={{ fontSize: "0.75rem", color: "#555" }}>
                  {formatDate(review.created_at)}
                </span>
              </div>
              <div
                style={{
                  fontWeight: 600,
                  color: "#ddd",
                  marginBottom: "4px",
                  fontSize: "0.88rem",
                }}
              >
                {review.title}
              </div>
              <div
                style={{ fontSize: "0.85rem", color: "#777", lineHeight: 1.7 }}
              >
                {review.comment}
              </div>
            </div>
          ))
        ) : (
          <p
            style={{ color: "#555", fontSize: "0.9rem", marginBottom: "2rem" }}
          >
            No reviews yet. Be the first to review this product!
          </p>
        )}

        {/* Write a review form */}
        <div
          style={{
            background: "#111",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "14px",
            padding: "2rem",
            marginTop: "2rem",
          }}
        >
          <h3
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: "#F0EDE6",
              marginBottom: "1.5rem",
            }}
          >
            Write a Review
          </h3>

          {isLoggedIn ? (
            <form onSubmit={handleReviewSubmit}>
              {/* Star rating selector */}
              <div style={{ marginBottom: "1rem" }}>
                <label
                  style={{
                    fontSize: "0.78rem",
                    color: "#777",
                    textTransform: "uppercase",
                    letterSpacing: "0.07em",
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  Rating
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() =>
                        setReviewForm((p) => ({ ...p, rating: star }))
                      }
                      style={{
                        background: "none",
                        border: "none",
                        fontSize: "1.5rem",
                        cursor: "pointer",
                        color: star <= reviewForm.rating ? "#FFB800" : "#333",
                      }}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              {/* Review title */}
              <input
                type="text"
                placeholder="Review title"
                value={reviewForm.title}
                onChange={(e) =>
                  setReviewForm((p) => ({ ...p, title: e.target.value }))
                }
                style={inputStyle}
                required
              />

              {/* Review comment */}
              <textarea
                placeholder="Share your experience with this product..."
                value={reviewForm.comment}
                onChange={(e) =>
                  setReviewForm((p) => ({ ...p, comment: e.target.value }))
                }
                style={{
                  ...inputStyle,
                  minHeight: "120px",
                  resize: "vertical",
                }}
                required
              />

              <button
                type="submit"
                style={{
                  background: reviewLoading ? "#333" : "#FF5C00",
                  color: "#fff",
                  border: "none",
                  borderRadius: "40px",
                  padding: "0.8rem 2rem",
                  fontSize: "0.9rem",
                  fontWeight: 700,
                  cursor: reviewLoading ? "not-allowed" : "pointer",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                disabled={reviewLoading}
              >
                {reviewLoading ? "⏳ Submitting..." : "Submit Review"}
              </button>
            </form>
          ) : (
            <p style={{ color: "#666", fontSize: "0.9rem" }}>
              Please{" "}
              <a href="/login" style={{ color: "#FF5C00" }}>
                login
              </a>{" "}
              to write a review.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetailPage;
