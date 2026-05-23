// ============================================================
// components/ui/Toast.jsx — Notification Toast Component
//
// Shows popup notification messages to the user.
// Examples:
//   "Item added to cart!" ✅
//   "Please login first." ⚠️
//   "Order placed successfully!" 🎉
// ============================================================

import React, { useEffect } from "react";

function Toast({
  message, // Message to display
  type = "success", // 'success', 'error', 'warning'
  onClose, // Function to call when toast closes
  duration = 3000, // How long to show (milliseconds)
}) {
  // Auto-close the toast after duration
  useEffect(() => {
    const timer = setTimeout(() => {
      if (onClose) onClose();
    }, duration);

    // Cleanup timer when component unmounts
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  // Colors for each toast type
  const colors = {
    success: { bg: "rgba(29,191,115,0.15)", border: "#1DBF73", icon: "✅" },
    error: { bg: "rgba(255,68,68,0.15)", border: "#FF4444", icon: "❌" },
    warning: { bg: "rgba(255,184,0,0.15)", border: "#FFB800", icon: "⚠️" },
  };

  const { bg, border, icon } = colors[type] || colors.success;

  const toastStyle = {
    position: "fixed",
    bottom: "2rem",
    right: "2rem",
    background: bg,
    border: `1px solid ${border}`,
    borderRadius: "12px",
    padding: "1rem 1.4rem",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    zIndex: 9999,
    maxWidth: "350px",
    animation: "slideInToast 0.3s ease",
    boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
  };

  return (
    <>
      <style>{`
        @keyframes slideInToast {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
      `}</style>
      <div style={toastStyle}>
        <span style={{ fontSize: "1.2rem" }}>{icon}</span>
        <span style={{ fontSize: "0.88rem", color: "#F0EDE6", flex: 1 }}>
          {message}
        </span>
        {/* Close button */}
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "#666",
            cursor: "pointer",
            fontSize: "1rem",
            padding: 0,
          }}
        >
          ✕
        </button>
      </div>
    </>
  );
}

export default Toast;
