// ============================================================
// components/layout/Navbar.jsx — Navigation Bar
//
// Appears on every page of the website.
// Contains:
//   - Store logo (links to home)
//   - Search bar
//   - Category navigation
//   - Cart icon with item count badge
//   - Login/Register or User menu
// ============================================================

import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

function Navbar() {
  // Get auth state and functions from context
  const { user, isLoggedIn, logout } = useAuth();

  // Get cart count from context
  const { cartCount } = useCart();

  // Search input value
  const [searchQuery, setSearchQuery] = useState("");

  // Controls mobile menu open/close
  const [menuOpen, setMenuOpen] = useState(false);

  // Controls user dropdown menu open/close
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Track scroll position for navbar style change
  const [scrolled, setScrolled] = useState(false);

  // useNavigate lets us redirect programmatically
  const navigate = useNavigate();

  // Listen for scroll to change navbar appearance
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to products page with search query
      navigate(`/products?search=${searchQuery.trim()}`);
      setSearchQuery("");
    }
  };

  // ── Styles ──

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: scrolled ? "rgba(10,10,10,0.97)" : "#0A0A0A",
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    backdropFilter: "blur(16px)",
    transition: "all 0.3s ease",
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 5vw",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "70px",
    gap: "1.5rem",
  };

  const logoStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.4rem",
    fontWeight: 800,
    color: "#FF5C00",
    textDecoration: "none",
    letterSpacing: "-0.02em",
    flexShrink: 0,
  };

  const searchFormStyle = {
    display: "flex",
    flex: 1,
    maxWidth: "420px",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "40px",
    overflow: "hidden",
    alignItems: "center",
  };

  const searchInputStyle = {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    padding: "0.6rem 1.2rem",
    color: "#F0EDE6",
    fontSize: "0.88rem",
    fontFamily: "'DM Sans', sans-serif",
  };

  const searchBtnStyle = {
    background: "#FF5C00",
    border: "none",
    padding: "0.6rem 1rem",
    cursor: "pointer",
    color: "#fff",
    fontSize: "1rem",
    display: "flex",
    alignItems: "center",
  };

  const navActionsStyle = {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    flexShrink: 0,
  };

  const cartBtnStyle = {
    position: "relative",
    background: "rgba(255,92,0,0.1)",
    border: "1px solid rgba(255,92,0,0.3)",
    borderRadius: "40px",
    padding: "0.5rem 1rem",
    color: "#FF5C00",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "0.85rem",
    fontWeight: 600,
    textDecoration: "none",
    fontFamily: "'DM Sans', sans-serif",
  };

  const badgeStyle = {
    position: "absolute",
    top: "-8px",
    right: "-8px",
    background: "#FF5C00",
    color: "#fff",
    borderRadius: "50%",
    width: "20px",
    height: "20px",
    fontSize: "0.65rem",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const loginBtnStyle = {
    background: "#FF5C00",
    color: "#fff",
    border: "none",
    borderRadius: "40px",
    padding: "0.55rem 1.2rem",
    fontSize: "0.82rem",
    fontWeight: 600,
    cursor: "pointer",
    textDecoration: "none",
    fontFamily: "'DM Sans', sans-serif",
  };

  const userBtnStyle = {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "40px",
    padding: "0.5rem 1rem",
    color: "#ddd",
    cursor: "pointer",
    fontSize: "0.82rem",
    fontFamily: "'DM Sans', sans-serif",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    position: "relative",
  };

  const dropdownStyle = {
    position: "absolute",
    top: "calc(100% + 10px)",
    right: 0,
    background: "#161616",
    border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: "12px",
    padding: "0.5rem",
    minWidth: "180px",
    display: userMenuOpen ? "flex" : "none",
    flexDirection: "column",
    gap: "2px",
    zIndex: 100,
  };

  const dropdownItemStyle = {
    padding: "0.6rem 1rem",
    borderRadius: "8px",
    color: "#ccc",
    fontSize: "0.85rem",
    cursor: "pointer",
    textDecoration: "none",
    display: "block",
    transition: "background 0.2s",
  };

  return (
    <>
      {/* CSS for hover effects */}
      <style>{`
        .nav-search-input::placeholder { color: #555; }
        .dropdown-item:hover { background: rgba(255,255,255,0.06) !important; color: #FF5C00 !important; }
        .nav-link:hover { color: #FF5C00 !important; }
      `}</style>

      <nav style={navStyle}>
        <div style={containerStyle}>
          {/* ── Logo ── */}
          <Link to="/" style={logoStyle}>
            ShopHub
          </Link>

          {/* ── Search Bar ── */}
          <form onSubmit={handleSearch} style={searchFormStyle}>
            <input
              type="text"
              className="nav-search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={searchInputStyle}
            />
            <button type="submit" style={searchBtnStyle}>
              🔍
            </button>
          </form>

          {/* ── Nav Actions ── */}
          <div style={navActionsStyle}>
            {/* Category Link */}
            <Link
              to="/products"
              className="nav-link"
              style={{
                fontSize: "0.85rem",
                color: "#888",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
            >
              Products
            </Link>

            {/* Cart Button with Badge */}
            <Link to="/cart" style={cartBtnStyle}>
              🛒 Cart
              {/* Show badge only if cart has items */}
              {cartCount > 0 && <span style={badgeStyle}>{cartCount}</span>}
            </Link>

            {/* User Menu — shows different content based on login status */}
            {isLoggedIn ? (
              // Logged in — show user name with dropdown
              <div
                style={userBtnStyle}
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                👤 {user?.first_name}
                <span>▾</span>
                {/* Dropdown Menu */}
                <div style={dropdownStyle}>
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    style={dropdownItemStyle}
                    onClick={() => setUserMenuOpen(false)}
                  >
                    My Profile
                  </Link>
                  <Link
                    to="/orders"
                    className="dropdown-item"
                    style={dropdownItemStyle}
                    onClick={() => setUserMenuOpen(false)}
                  >
                    My Orders
                  </Link>
                  <div
                    className="dropdown-item"
                    style={{ ...dropdownItemStyle, color: "#FF5C00" }}
                    onClick={logout}
                  >
                    Logout
                  </div>
                </div>
              </div>
            ) : (
              // Not logged in — show Login button
              <Link to="/login" style={loginBtnStyle}>
                Login
              </Link>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
