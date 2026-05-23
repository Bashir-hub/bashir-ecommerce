// ============================================================
// components/cart/CartItem.jsx — Single Cart Item Row
// Displays one product in the shopping cart with
// quantity controls and remove button.
// ============================================================

import React from "react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";

function CartItem({ item }) {
  // Get cart functions from context
  const { updateQuantity, removeFromCart } = useCart();

  const rowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    padding: "1.2rem",
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "12px",
    marginBottom: "0.8rem",
  };

  const imgStyle = {
    width: "70px",
    height: "70px",
    objectFit: "cover",
    borderRadius: "8px",
    background: "#1a1a1a",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "1.5rem",
  };

  const infoStyle = {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  };

  const nameStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "0.92rem",
    fontWeight: 700,
    color: "#F0EDE6",
  };

  const priceStyle = {
    fontSize: "0.85rem",
    color: "#FF5C00",
    fontWeight: 600,
  };

  const qtyStyle = {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  };

  const qtyBtnStyle = {
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#ddd",
    cursor: "pointer",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'DM Sans', sans-serif",
  };

  const qtyNumStyle = {
    fontSize: "0.9rem",
    fontWeight: 600,
    color: "#F0EDE6",
    minWidth: "24px",
    textAlign: "center",
  };

  const removeBtnStyle = {
    background: "none",
    border: "none",
    color: "#555",
    cursor: "pointer",
    fontSize: "1rem",
    padding: "4px",
    transition: "color 0.2s",
    flexShrink: 0,
  };

  const subtotalStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1rem",
    fontWeight: 800,
    color: "#F0EDE6",
    minWidth: "80px",
    textAlign: "right",
    flexShrink: 0,
  };

  return (
    <div style={rowStyle}>
      {/* Product image */}
      <div style={imgStyle}>
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.name}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        ) : (
          "🛍️"
        )}
      </div>

      {/* Product info */}
      <div style={infoStyle}>
        <div style={nameStyle}>{item.name}</div>
        <div style={priceStyle}>{formatPrice(item.price)} each</div>
      </div>

      {/* Quantity controls */}
      <div style={qtyStyle}>
        <button
          style={qtyBtnStyle}
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
        >
          −
        </button>
        <span style={qtyNumStyle}>{item.quantity}</span>
        <button
          style={qtyBtnStyle}
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
        >
          +
        </button>
      </div>

      {/* Item subtotal */}
      <div style={subtotalStyle}>{formatPrice(item.price * item.quantity)}</div>

      {/* Remove button */}
      <button
        style={removeBtnStyle}
        onClick={() => removeFromCart(item.id)}
        title="Remove item"
      >
        🗑️
      </button>
    </div>
  );
}

export default CartItem;
