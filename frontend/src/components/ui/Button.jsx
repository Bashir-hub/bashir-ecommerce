// ============================================================
// components/ui/Button.jsx — Reusable Button Component
//
// Used everywhere in the app for consistent button styling.
// Supports different variants: primary, outline, danger
// ============================================================

import React from "react";

function Button({
  children, // Button text or content
  onClick, // Click handler function
  type = "button", // HTML button type
  variant = "primary", // 'primary', 'outline', 'danger'
  disabled = false, // Disable the button
  loading = false, // Show loading spinner
  fullWidth = false, // Take full width of parent
  style = {}, // Additional custom styles
}) {
  // Base styles shared by all variants
  const baseStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "0.75rem 1.8rem",
    borderRadius: "40px",
    fontSize: "0.9rem",
    fontWeight: 600,
    fontFamily: "'DM Sans', sans-serif",
    cursor: disabled || loading ? "not-allowed" : "pointer",
    opacity: disabled || loading ? 0.6 : 1,
    transition: "all 0.2s ease",
    border: "none",
    width: fullWidth ? "100%" : "auto",
    ...style,
  };

  // Styles for each variant
  const variantStyles = {
    primary: {
      background: "#FF5C00",
      color: "#fff",
    },
    outline: {
      background: "transparent",
      color: "#FF5C00",
      border: "1px solid #FF5C00",
    },
    danger: {
      background: "#FF4444",
      color: "#fff",
    },
    secondary: {
      background: "rgba(255,255,255,0.06)",
      color: "#ddd",
      border: "1px solid rgba(255,255,255,0.1)",
    },
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{ ...baseStyle, ...variantStyles[variant] }}
    >
      {/* Show spinner when loading */}
      {loading ? "⏳ Loading..." : children}
    </button>
  );
}

export default Button;
