// ============================================================
// pages/PaymentVerifyPage.jsx — Payment Verification Page
//
// After customer pays on Paystack, they are redirected back
// to this page. This page calls Django to verify the payment.
// URL: /payment/verify/:reference
// ============================================================

import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../utils/api";
import Spinner from "../components/ui/Spinner";

function PaymentVerifyPage() {
  // Get payment reference from URL
  const { reference } = useParams();
  const navigate = useNavigate();

  // 'loading' | 'success' | 'failed'
  const [status, setStatus] = useState("loading");
  const [orderId, setOrderId] = useState(null);

  useEffect(() => {
    const verifyPayment = async () => {
      try {
        // Call Django to verify payment with Paystack
        const response = await api.get(`/api/payments/verify/${reference}/`);

        if (response.data.status === "success") {
          setOrderId(response.data.order_id);
          setStatus("success");
        } else {
          setStatus("failed");
        }
      } catch (error) {
        setStatus("failed");
      }
    };

    verifyPayment();
  }, [reference]);

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    background: "#0A0A0A",
  };

  const cardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "20px",
    padding: "3rem 2.5rem",
    maxWidth: "440px",
    width: "100%",
    textAlign: "center",
  };

  // Loading state
  if (status === "loading") {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <Spinner />
          <p style={{ color: "#888", marginTop: "1rem", fontSize: "0.95rem" }}>
            Verifying your payment...
          </p>
        </div>
      </div>
    );
  }

  // Success state
  if (status === "success") {
    return (
      <div style={pageStyle}>
        <div style={cardStyle}>
          <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>🎉</div>
          <h2
            style={{
              fontFamily: "'Syne',sans-serif",
              fontSize: "1.8rem",
              fontWeight: 800,
              color: "#F0EDE6",
              marginBottom: "0.8rem",
            }}
          >
            Payment Successful!
          </h2>
          <p
            style={{
              color: "#888",
              marginBottom: "2rem",
              fontSize: "0.9rem",
              lineHeight: 1.7,
            }}
          >
            Your order has been placed successfully. You will receive a
            confirmation email shortly.
          </p>
          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link
              to={`/orders`}
              style={{
                background: "#FF5C00",
                color: "#fff",
                padding: "0.8rem 1.8rem",
                borderRadius: "40px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.9rem",
              }}
            >
              View My Orders
            </Link>
            <Link
              to="/products"
              style={{
                background: "transparent",
                color: "#888",
                padding: "0.8rem 1.8rem",
                borderRadius: "40px",
                textDecoration: "none",
                border: "1px solid rgba(255,255,255,0.1)",
                fontSize: "0.9rem",
              }}
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Failed state
  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div style={{ fontSize: "4rem", marginBottom: "1.5rem" }}>❌</div>
        <h2
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "1.8rem",
            fontWeight: 800,
            color: "#F0EDE6",
            marginBottom: "0.8rem",
          }}
        >
          Payment Failed
        </h2>
        <p
          style={{
            color: "#888",
            marginBottom: "2rem",
            fontSize: "0.9rem",
            lineHeight: 1.7,
          }}
        >
          Your payment could not be verified. Please try again or contact
          support.
        </p>
        <Link
          to="/cart"
          style={{
            background: "#FF5C00",
            color: "#fff",
            padding: "0.8rem 1.8rem",
            borderRadius: "40px",
            textDecoration: "none",
            fontWeight: 600,
            fontSize: "0.9rem",
          }}
        >
          Back to Cart
        </Link>
      </div>
    </div>
  );
}

export default PaymentVerifyPage;
