// ============================================================
// pages/OrdersPage.jsx — Order History Page
// Shows all orders placed by the logged-in user.
// URL: /orders
// ============================================================

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";
import { formatPrice, formatDate, getStatusColor } from "../utils/helpers";
import Spinner from "../components/ui/Spinner";

function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch orders when page loads
  useEffect(() => {
    api
      .get("/api/orders/")
      .then((res) => setOrders(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "900px",
    margin: "0 auto",
  };

  const orderCardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "14px",
    padding: "1.5rem",
    marginBottom: "1.2rem",
  };

  const orderHeaderStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "1rem",
    flexWrap: "wrap",
    gap: "0.5rem",
  };

  if (loading)
    return (
      <div style={{ paddingTop: "80px" }}>
        <Spinner />
      </div>
    );

  return (
    <div style={pageStyle}>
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
          My Account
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
          My Orders
        </h1>
      </div>

      {orders.length === 0 ? (
        // Empty state
        <div
          style={{
            textAlign: "center",
            padding: "4rem 2rem",
            background: "#111",
            borderRadius: "14px",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📦</div>
          <p style={{ color: "#666", marginBottom: "1.5rem" }}>
            You haven't placed any orders yet.
          </p>
          <Link
            to="/products"
            style={{
              background: "#FF5C00",
              color: "#fff",
              padding: "0.8rem 2rem",
              borderRadius: "40px",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        orders.map((order) => (
          <div key={order.id} style={orderCardStyle}>
            {/* Order header */}
            <div style={orderHeaderStyle}>
              <div>
                <span
                  style={{
                    fontFamily: "'Syne',sans-serif",
                    fontWeight: 700,
                    color: "#F0EDE6",
                    fontSize: "0.95rem",
                  }}
                >
                  Order #{order.id}
                </span>
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "#555",
                    marginLeft: "12px",
                  }}
                >
                  {formatDate(order.created_at)}
                </span>
              </div>

              {/* Status badge */}
              <span
                style={{
                  background: `${getStatusColor(order.status)}20`,
                  border: `1px solid ${getStatusColor(order.status)}50`,
                  color: getStatusColor(order.status),
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  padding: "4px 12px",
                  borderRadius: "20px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                {order.status_display}
              </span>
            </div>

            {/* Order items */}
            <div style={{ marginBottom: "1rem" }}>
              {order.items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: "0.85rem",
                    marginBottom: "4px",
                  }}
                >
                  <span style={{ color: "#888" }}>
                    {item.name} × {item.quantity}
                  </span>
                  <span style={{ color: "#F0EDE6" }}>
                    {formatPrice(item.subtotal)}
                  </span>
                </div>
              ))}
            </div>

            {/* Order footer */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderTop: "1px solid rgba(255,255,255,0.06)",
                paddingTop: "1rem",
                flexWrap: "wrap",
                gap: "0.5rem",
              }}
            >
              <div style={{ fontSize: "0.85rem", color: "#888" }}>
                Delivery to:{" "}
                <span style={{ color: "#ddd" }}>
                  {order.delivery_city}, {order.delivery_state}
                </span>
              </div>
              <div
                style={{
                  fontFamily: "'Syne',sans-serif",
                  fontWeight: 800,
                  color: "#FF5C00",
                  fontSize: "1.1rem",
                }}
              >
                {formatPrice(order.grand_total)}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default OrdersPage;
