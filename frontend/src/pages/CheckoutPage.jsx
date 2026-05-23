// ============================================================
// pages/CheckoutPage.jsx — Checkout Page
//
// Customer fills in delivery details and places the order.
// After placing order, redirects to Paystack for payment.
// URL: /checkout
// ============================================================

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { formatPrice } from "../utils/helpers";
import api from "../utils/api";
import Toast from "../components/ui/Toast";

const DELIVERY_FEE = 1500;

function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // Toast notification state
  const [toast, setToast] = useState(null);

  // Loading state while placing order
  const [loading, setLoading] = useState(false);

  // Delivery form data — pre-filled from user profile
  const [formData, setFormData] = useState({
    delivery_name: user ? `${user.first_name} ${user.last_name}` : "",
    delivery_email: user?.email || "",
    delivery_phone: user?.phone || "",
    delivery_address: user?.address || "",
    delivery_city: user?.city || "",
    delivery_state: user?.state || "",
    delivery_country: user?.country || "Nigeria",
  });

  // Update form field on change
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Handle form submission — place order then go to payment
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Step 1: Create the order in Django
      const orderResponse = await api.post("/api/orders/create/", {
        ...formData,
        // Send cart items to Django
        items: cartItems.map((item) => ({
          product_id: item.id,
          quantity: item.quantity,
        })),
      });

      const order = orderResponse.data;

      // Step 2: Initialize Paystack payment
      const paymentResponse = await api.post("/api/payments/initialize/", {
        order_id: order.id,
      });

      // Step 3: Clear cart after successful order
      clearCart();

      // Step 4: Redirect to Paystack payment page
      // Customer pays on Paystack then returns to our site
      window.location.href = paymentResponse.data.authorization_url;
    } catch (error) {
      setToast({
        message:
          error.response?.data?.error ||
          "Failed to place order. Please try again.",
        type: "error",
      });
      setLoading(false);
    }
  };

  // ── Styles ──

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "1100px",
    margin: "0 auto",
  };

  const layoutStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 350px",
    gap: "2.5rem",
    alignItems: "start",
  };

  const formCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "2rem",
  };

  const sectionTitleStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1rem",
    fontWeight: 800,
    color: "#F0EDE6",
    marginBottom: "1.2rem",
    letterSpacing: "-0.01em",
  };

  const formRowStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
    marginBottom: "1rem",
  };

  const groupStyle = {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "1rem",
  };

  const labelStyle = {
    fontSize: "0.75rem",
    color: "#777",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    fontWeight: 600,
  };

  const inputStyle = {
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "0.75rem 1rem",
    color: "#F0EDE6",
    fontSize: "0.9rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    width: "100%",
  };

  const summaryCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "1.8rem",
    position: "sticky",
    top: "90px",
  };

  return (
    <div style={pageStyle}>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Page title */}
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
          Almost There
        </span>
        <h1
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "clamp(1.8rem,4vw,2.4rem)",
            fontWeight: 800,
            color: "#F0EDE6",
            marginTop: "4px",
            letterSpacing: "-0.02em",
          }}
        >
          Checkout
        </h1>
      </div>

      <form onSubmit={handleSubmit}>
        <div style={layoutStyle}>
          {/* ── Delivery Form ── */}
          <div style={formCardStyle}>
            <div style={sectionTitleStyle}>📦 Delivery Information</div>

            {/* Name row */}
            <div style={formRowStyle}>
              <div style={groupStyle}>
                <label style={labelStyle}>Full Name</label>
                <input
                  style={inputStyle}
                  type="text"
                  name="delivery_name"
                  value={formData.delivery_name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div style={groupStyle}>
                <label style={labelStyle}>Phone Number</label>
                <input
                  style={inputStyle}
                  type="tel"
                  name="delivery_phone"
                  value={formData.delivery_phone}
                  onChange={handleChange}
                  placeholder="+234 800 000 0000"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div style={groupStyle}>
              <label style={labelStyle}>Email Address</label>
              <input
                style={inputStyle}
                type="email"
                name="delivery_email"
                value={formData.delivery_email}
                onChange={handleChange}
                placeholder="john@email.com"
                required
              />
            </div>

            {/* Address */}
            <div style={groupStyle}>
              <label style={labelStyle}>Delivery Address</label>
              <textarea
                style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
                name="delivery_address"
                value={formData.delivery_address}
                onChange={handleChange}
                placeholder="House number, street name..."
                required
              />
            </div>

            {/* City and State */}
            <div style={formRowStyle}>
              <div style={groupStyle}>
                <label style={labelStyle}>City</label>
                <input
                  style={inputStyle}
                  type="text"
                  name="delivery_city"
                  value={formData.delivery_city}
                  onChange={handleChange}
                  placeholder="Lagos"
                  required
                />
              </div>
              <div style={groupStyle}>
                <label style={labelStyle}>State</label>
                <input
                  style={inputStyle}
                  type="text"
                  name="delivery_state"
                  value={formData.delivery_state}
                  onChange={handleChange}
                  placeholder="Lagos State"
                  required
                />
              </div>
            </div>

            {/* Country */}
            <div style={groupStyle}>
              <label style={labelStyle}>Country</label>
              <input
                style={inputStyle}
                type="text"
                name="delivery_country"
                value={formData.delivery_country}
                onChange={handleChange}
                placeholder="Nigeria"
                required
              />
            </div>
          </div>

          {/* ── Order Summary ── */}
          <div style={summaryCardStyle}>
            <div
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "1.1rem",
                fontWeight: 800,
                color: "#F0EDE6",
                marginBottom: "1.5rem",
              }}
            >
              Order Summary
            </div>

            {/* Cart items */}
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "0.7rem",
                  fontSize: "0.83rem",
                }}
              >
                <span style={{ color: "#888", flex: 1, paddingRight: "10px" }}>
                  {item.name} × {item.quantity}
                </span>
                <span
                  style={{ color: "#F0EDE6", fontWeight: 600, flexShrink: 0 }}
                >
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}

            {/* Divider */}
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.07)",
                margin: "1rem 0",
              }}
            />

            {/* Subtotal */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "0.7rem",
                fontSize: "0.88rem",
              }}
            >
              <span style={{ color: "#888" }}>Subtotal</span>
              <span style={{ color: "#F0EDE6", fontWeight: 600 }}>
                {formatPrice(cartTotal)}
              </span>
            </div>

            {/* Delivery fee */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "1rem",
                fontSize: "0.88rem",
              }}
            >
              <span style={{ color: "#888" }}>Delivery Fee</span>
              <span style={{ color: "#F0EDE6", fontWeight: 600 }}>
                {formatPrice(DELIVERY_FEE)}
              </span>
            </div>

            {/* Divider */}
            <div
              style={{
                borderTop: "1px solid rgba(255,255,255,0.07)",
                margin: "1rem 0",
              }}
            />

            {/* Total */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "1.5rem",
              }}
            >
              <span
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontWeight: 800,
                  color: "#F0EDE6",
                }}
              >
                Total
              </span>
              <span
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontSize: "1.4rem",
                  fontWeight: 800,
                  color: "#FF5C00",
                }}
              >
                {formatPrice(cartTotal + DELIVERY_FEE)}
              </span>
            </div>

            {/* Place order button */}
            <button
              type="submit"
              style={{
                width: "100%",
                background: loading ? "#333" : "#FF5C00",
                color: "#fff",
                border: "none",
                borderRadius: "40px",
                padding: "0.9rem",
                fontSize: "0.95rem",
                fontWeight: 700,
                cursor: loading ? "not-allowed" : "pointer",
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: "0.8rem",
              }}
              disabled={loading}
            >
              {loading ? "⏳ Processing..." : "🔒 Pay with Paystack"}
            </button>

            <p
              style={{
                textAlign: "center",
                fontSize: "0.73rem",
                color: "#444",
              }}
            >
              You will be redirected to Paystack to complete payment
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

export default CheckoutPage;
