// ============================================================
// utils/helpers.js — Reusable Helper Functions
// Used across many components in the app
// ============================================================

// Format price in Nigerian Naira
// Example: 5000 → "₦5,000.00"
export const formatPrice = (price) => {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
  }).format(price);
};

// Truncate long text with ellipsis
// Example: truncateText("Hello World", 5) → "Hello..."
export const truncateText = (text, maxLength) => {
  if (!text) return "";
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + "...";
};

// Calculate discount percentage between old and new price
// Example: oldPrice=10000, price=8000 → 20
export const getDiscountPercentage = (oldPrice, newPrice) => {
  if (!oldPrice || oldPrice <= newPrice) return 0;
  return Math.round(((oldPrice - newPrice) / oldPrice) * 100);
};

// Render star rating as string of stars
// Example: 4 → "★★★★☆"
export const renderStars = (rating) => {
  const full = "★".repeat(Math.floor(rating));
  const empty = "☆".repeat(5 - Math.floor(rating));
  return full + empty;
};

// Format date to readable string
// Example: "2026-01-15T10:30:00Z" → "January 15, 2026"
export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-NG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Get order status color for badges
// Each status has its own color for easy identification
export const getStatusColor = (status) => {
  const colors = {
    pending: "#FFB800", // Yellow  — waiting for payment
    paid: "#1DBF73", // Green   — payment confirmed
    processing: "#4A90E2", // Blue    — being prepared
    shipped: "#9B59B6", // Purple  — on the way
    delivered: "#1DBF73", // Green   — received by customer
    cancelled: "#FF4444", // Red     — order cancelled
    refunded: "#FF5C00", // Orange  — money returned
  };
  // Return color for status or grey if status not found
  return colors[status] || "#888";
};
