// ============================================================
// components/layout/Footer.jsx — Site Footer
// Appears at the bottom of every page.
// ============================================================

import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  const year = new Date().getFullYear();

  const footerStyle = {
    background: "#060606",
    borderTop: "1px solid rgba(255,255,255,0.05)",
    padding: "3rem 5vw 2rem",
    marginTop: "auto",
  };

  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "2rem",
    maxWidth: "1200px",
    margin: "0 auto 2rem",
  };

  const logoStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.4rem",
    fontWeight: 800,
    color: "#FF5C00",
    marginBottom: "0.8rem",
  };

  const taglineStyle = {
    fontSize: "0.83rem",
    color: "#444",
    lineHeight: 1.7,
  };

  const colTitleStyle = {
    fontSize: "0.75rem",
    color: "#FF5C00",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    fontWeight: 600,
    marginBottom: "1rem",
  };

  const linkStyle = {
    display: "block",
    fontSize: "0.85rem",
    color: "#555",
    textDecoration: "none",
    marginBottom: "0.6rem",
    transition: "color 0.2s",
  };

  const bottomStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "1rem",
    maxWidth: "1200px",
    margin: "0 auto",
    paddingTop: "2rem",
    borderTop: "1px solid rgba(255,255,255,0.05)",
  };

  return (
    <footer style={footerStyle}>
      <style>{`.footer-link:hover { color: #FF5C00 !important; }`}</style>

      <div style={gridStyle}>
        {/* Brand column */}
        <div>
          <div style={logoStyle}>ShopHub</div>
          <p style={taglineStyle}>
            Your one-stop shop for everything you need. Quality products, fast
            delivery, secure payments.
          </p>
        </div>

        {/* Shop links */}
        <div>
          <div style={colTitleStyle}>Shop</div>
          <Link to="/products" className="footer-link" style={linkStyle}>
            All Products
          </Link>
          <Link
            to="/products?featured=true"
            className="footer-link"
            style={linkStyle}
          >
            Featured
          </Link>
          <Link
            to="/products?sort=newest"
            className="footer-link"
            style={linkStyle}
          >
            New Arrivals
          </Link>
        </div>

        {/* Account links */}
        <div>
          <div style={colTitleStyle}>Account</div>
          <Link to="/login" className="footer-link" style={linkStyle}>
            Login
          </Link>
          <Link to="/register" className="footer-link" style={linkStyle}>
            Register
          </Link>
          <Link to="/orders" className="footer-link" style={linkStyle}>
            My Orders
          </Link>
          <Link to="/profile" className="footer-link" style={linkStyle}>
            My Profile
          </Link>
        </div>

        {/* Contact info */}
        <div>
          <div style={colTitleStyle}>Contact</div>
          <p style={{ ...linkStyle, cursor: "default" }}>
            📧 support@shophub.com
          </p>
          <p style={{ ...linkStyle, cursor: "default" }}>
            📱 +234 800 000 0000
          </p>
          <p style={{ ...linkStyle, cursor: "default" }}>📍 Nigeria</p>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={bottomStyle}>
        <p style={{ fontSize: "0.78rem", color: "#333" }}>
          © {year} ShopHub. All Rights Reserved.
        </p>
        <p style={{ fontSize: "0.78rem", color: "#333" }}>
          Built with Django + React · Powered by Paystack
        </p>
      </div>
    </footer>
  );
}

export default Footer;
