// ============================================================
// pages/CartPage.jsx — Shopping Cart Page
//
// Shows all items in the cart with:
//   - Product image, name, price
//   - Quantity controls (increase/decrease/remove)
//   - Order summary with subtotal, delivery fee, total
//   - Checkout button
// URL: /cart
// ============================================================

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import CartItem from "../components/cart/CartItem";

// Standard delivery fee in Naira
const DELIVERY_FEE = 1500;

function CartPage() {
  // Get cart data and functions from context
  const { cartItems, cartTotal, clearCart } = useCart();

  // Check if user is logged in
  const { isLoggedIn } = useAuth();

  const navigate = useNavigate();

  // Handle proceed to checkout button
  const handleCheckout = () => {
    if (!isLoggedIn) {
      // Redirect to login if not logged in
      // After login, user will be sent back to checkout
      navigate("/login?next=/checkout");
      return;
    }
    navigate("/checkout");
  };

  // ── Styles ──

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "1100px",
    margin: "0 auto",
  };

  const headerStyle = {
    marginBottom: "2rem",
  };

  const pageTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
    fontWeight: 800,
    color: "#F0EDE6",
    letterSpacing: "-0.02em",
  };

  const layoutStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 340px",
    gap: "2rem",
    alignItems: "start",
  };

  const summaryCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "1.8rem",
    position: "sticky",
    top: "90px",
  };

  const summaryTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.1rem",
    fontWeight: 800,
    color: "#F0EDE6",
    marginBottom: "1.5rem",
    letterSpacing: "-0.01em",
  };

  const summaryRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.8rem",
    fontSize: "0.88rem",
  };

  const dividerStyle = {
    borderTop: "1px solid rgba(255,255,255,0.07)",
    margin: "1rem 0",
  };

  const totalRowStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1.5rem",
  };

  const checkoutBtnStyle = {
    width: "100%",
    background: "#FF5C00",
    color: "#fff",
    border: "none",
    borderRadius: "40px",
    padding: "0.9rem",
    fontSize: "0.95rem",
    fontWeight: 700,
    cursor: "pointer",
    fontFamily: "'DM Sans', sans-serif",
    transition: "opacity 0.2s",
    marginBottom: "0.8rem",
  };

  const continueBtnStyle = {
    display: "block",
    textAlign: "center",
    color: "#888",
    fontSize: "0.83rem",
    textDecoration: "none",
    padding: "0.5rem",
    transition: "color 0.2s",
  };

  // ── Empty Cart State ──
  if (cartItems.length === 0) {
    return (
      <div style={{ ...pageStyle, textAlign: "center", paddingTop: "8rem" }}>
        <div style={{ fontSize: "5rem", marginBottom: "1.5rem" }}>🛒</div>
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "1.8rem",
            fontWeight: 800,
            color: "#F0EDE6",
            marginBottom: "1rem",
          }}
        >
          Your cart is empty
        </h2>
        <p style={{ color: "#666", marginBottom: "2rem", fontSize: "0.95rem" }}>
          Looks like you haven't added anything yet.
        </p>
        <Link
          to="/products"
          style={{
            background: "#FF5C00",
            color: "#fff",
            padding: "0.85rem 2.2rem",
            borderRadius: "40px",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.92rem",
          }}
        >
          Start Shopping →
        </Link>
      </div>
    );
  }

  return (
    <div style={pageStyle}>
      {/* Page header */}
      <div style={headerStyle}>
        <h1 style={pageTitleStyle}>
          Shopping Cart
          <span
            style={{
              color: "#666",
              fontSize: "1.2rem",
              fontWeight: 400,
              marginLeft: "12px",
            }}
          >
            ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
          </span>
        </h1>
      </div>

      <div style={layoutStyle}>
        {/* ── Cart Items List ── */}
        <div>
          {/* Cart items */}
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}

          {/* Clear cart button */}
          <button
            onClick={clearCart}
            style={{
              background: "transparent",
              border: "1px solid rgba(255,68,68,0.3)",
              color: "#FF4444",
              borderRadius: "40px",
              padding: "0.5rem 1.2rem",
              cursor: "pointer",
              fontSize: "0.8rem",
              fontFamily: "'DM Sans', sans-serif",
              marginTop: "0.5rem",
            }}
          >
            🗑️ Clear Cart
          </button>
        </div>

        {/* ── Order Summary ── */}
        <div style={summaryCardStyle}>
          <div style={summaryTitleStyle}>Order Summary</div>

          {/* Subtotal */}
          <div style={summaryRowStyle}>
            <span style={{ color: "#888" }}>
              Subtotal ({cartItems.reduce((t, i) => t + i.quantity, 0)} items)
            </span>
            <span style={{ color: "#F0EDE6", fontWeight: 600 }}>
              {formatPrice(cartTotal)}
            </span>
          </div>

          {/* Delivery fee */}
          <div style={summaryRowStyle}>
            <span style={{ color: "#888" }}>Delivery Fee</span>
            <span style={{ color: "#F0EDE6", fontWeight: 600 }}>
              {formatPrice(DELIVERY_FEE)}
            </span>
          </div>

          <div style={dividerStyle} />

          {/* Grand total */}
          <div style={totalRowStyle}>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.05rem",
                fontWeight: 800,
                color: "#F0EDE6",
              }}
            >
              Total
            </span>
            <span
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.4rem",
                fontWeight: 800,
                color: "#FF5C00",
              }}
            >
              {formatPrice(cartTotal + DELIVERY_FEE)}
            </span>
          </div>

          {/* Checkout button */}
          <button style={checkoutBtnStyle} onClick={handleCheckout}>
            {isLoggedIn ? "Proceed to Checkout →" : "Login to Checkout →"}
          </button>

          {/* Continue shopping link */}
          <Link to="/products" style={continueBtnStyle}>
            ← Continue Shopping
          </Link>

          {/* Security note */}
          <div
            style={{
              textAlign: "center",
              fontSize: "0.75rem",
              color: "#444",
              marginTop: "1rem",
            }}
          >
            🔒 Secure checkout powered by Paystack
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartPage;
