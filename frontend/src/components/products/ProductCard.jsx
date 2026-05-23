// ============================================================
// components/products/ProductCard.jsx — Product Card
//
// Displays a single product in the product grid.
// Shows: image, name, price, rating, discount badge.
// Clicking takes user to the product detail page.
// ============================================================

import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { formatPrice, renderStars, truncateText } from "../../utils/helpers";

function ProductCard({ product }) {
  // Get addToCart function from cart context
  const { addToCart, isInCart } = useCart();

  // Track hover state for card animation
  const [hovered, setHovered] = useState(false);

  // Track if item was just added (for button feedback)
  const [justAdded, setJustAdded] = useState(false);

  // Handle add to cart button click
  const handleAddToCart = (e) => {
    // Prevent navigation to product detail page
    e.preventDefault();
    e.stopPropagation();

    // Add product to cart
    addToCart(product, 1);

    // Show "Added!" feedback briefly
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  // ── Styles ──

  const cardStyle = {
    background: "#111111",
    border: hovered
      ? "1px solid rgba(255,92,0,0.45)"
      : "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    overflow: "hidden",
    transition: "transform 0.25s, border-color 0.25s",
    transform: hovered ? "translateY(-5px)" : "translateY(0)",
    display: "flex",
    flexDirection: "column",
    textDecoration: "none",
    color: "inherit",
  };

  const thumbStyle = {
    height: "200px",
    background: "#1a1a1a",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
  };

  const imgStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };

  const discountBadgeStyle = {
    position: "absolute",
    top: "10px",
    left: "10px",
    background: "#FF5C00",
    color: "#fff",
    fontSize: "0.7rem",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "20px",
  };

  const outOfStockBadgeStyle = {
    position: "absolute",
    top: "10px",
    right: "10px",
    background: "rgba(0,0,0,0.8)",
    color: "#FF4444",
    fontSize: "0.7rem",
    fontWeight: 700,
    padding: "3px 10px",
    borderRadius: "20px",
    border: "1px solid #FF4444",
  };

  const bodyStyle = {
    padding: "1.2rem",
    display: "flex",
    flexDirection: "column",
    flex: 1,
    gap: "6px",
  };

  const categoryStyle = {
    fontSize: "0.72rem",
    color: "#FF5C00",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    fontWeight: 600,
  };

  const nameStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.95rem",
    fontWeight: 700,
    color: "#F0EDE6",
    lineHeight: 1.3,
  };

  const ratingStyle = {
    fontSize: "0.82rem",
    color: "#FFB800",
    display: "flex",
    alignItems: "center",
    gap: "4px",
  };

  const priceRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    marginTop: "auto",
    paddingTop: "8px",
  };

  const priceStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.1rem",
    fontWeight: 800,
    color: "#FF5C00",
  };

  const oldPriceStyle = {
    fontSize: "0.82rem",
    color: "#555",
    textDecoration: "line-through",
  };

  const addBtnStyle = {
    marginTop: "8px",
    background: justAdded
      ? "#1DBF73"
      : isInCart(product.id)
        ? "rgba(255,92,0,0.15)"
        : "#FF5C00",
    color: "#fff",
    border: "none",
    borderRadius: "40px",
    padding: "0.55rem 1rem",
    fontSize: "0.8rem",
    fontWeight: 600,
    cursor: product.is_in_stock ? "pointer" : "not-allowed",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.2s",
    opacity: product.is_in_stock ? 1 : 0.5,
  };

  return (
    <Link
      to={`/products/${product.slug}`}
      style={cardStyle}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* ── Product Image ── */}
      <div style={thumbStyle}>
        {product.image_url ? (
          <img src={product.image_url} alt={product.name} style={imgStyle} />
        ) : (
          // Placeholder when no image
          <span style={{ fontSize: "3rem" }}>🛍️</span>
        )}

        {/* Discount badge */}
        {product.discount_percentage > 0 && (
          <div style={discountBadgeStyle}>-{product.discount_percentage}%</div>
        )}

        {/* Out of stock badge */}
        {!product.is_in_stock && (
          <div style={outOfStockBadgeStyle}>Out of Stock</div>
        )}
      </div>

      {/* ── Product Info ── */}
      <div style={bodyStyle}>
        {/* Category name */}
        <div style={categoryStyle}>{product.category_name}</div>

        {/* Product name */}
        <div style={nameStyle}>{truncateText(product.name, 50)}</div>

        {/* Star rating */}
        {product.average_rating > 0 && (
          <div style={ratingStyle}>
            <span>{renderStars(product.average_rating)}</span>
            <span style={{ color: "#666" }}>({product.average_rating})</span>
          </div>
        )}

        {/* Price row */}
        <div style={priceRowStyle}>
          <span style={priceStyle}>{formatPrice(product.price)}</span>
          {product.old_price && (
            <span style={oldPriceStyle}>{formatPrice(product.old_price)}</span>
          )}
        </div>

        {/* Add to Cart button */}
        <button
          style={addBtnStyle}
          onClick={handleAddToCart}
          disabled={!product.is_in_stock}
        >
          {justAdded
            ? "✓ Added!"
            : isInCart(product.id)
              ? "✓ In Cart"
              : product.is_in_stock
                ? "+ Add to Cart"
                : "Out of Stock"}
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;
