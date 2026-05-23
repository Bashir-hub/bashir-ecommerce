// ============================================================
// pages/LoginPage.jsx — Login Page
// URL: /login
// ============================================================

import React, { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/ui/Toast";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Where to redirect after login (default: home)
  const nextUrl = searchParams.get("next") || "/";

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(formData.email, formData.password);

    if (result.success) {
      navigate(nextUrl);
    } else {
      setToast({ message: result.message, type: "error" });
      setLoading(false);
    }
  };

  // ── Styles ──

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem 5vw",
    background: "#0A0A0A",
  };

  const cardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "20px",
    padding: "2.8rem 2.5rem",
    width: "100%",
    maxWidth: "420px",
    position: "relative",
  };

  const accentStyle = {
    position: "absolute",
    top: 0,
    left: "10%",
    right: "10%",
    height: "2px",
    background: "linear-gradient(90deg, transparent, #FF5C00, transparent)",
    borderRadius: "0 0 4px 4px",
  };

  const logoStyle = {
    fontFamily: "'Syne', sans-serif",
    fontSize: "1.6rem",
    fontWeight: 800,
    color: "#FF5C00",
    textAlign: "center",
    marginBottom: "0.5rem",
  };

  const subtitleStyle = {
    textAlign: "center",
    fontSize: "0.85rem",
    color: "#555",
    marginBottom: "2rem",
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
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    padding: "0.78rem 1rem",
    color: "#F0EDE6",
    fontSize: "0.9rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    width: "100%",
  };

  const submitStyle = {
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
    marginTop: "0.5rem",
    transition: "opacity 0.2s",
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

      <div style={cardStyle}>
        <div style={accentStyle} />

        <div style={logoStyle}>ShopHub</div>
        <p style={subtitleStyle}>Sign in to your account</p>

        <form onSubmit={handleSubmit}>
          <div style={groupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input
              style={inputStyle}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Password</label>
            <div style={{ position: "relative" }}>
              <input
                style={inputStyle}
                type={showPass ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "none",
                  border: "none",
                  color: "#555",
                  cursor: "pointer",
                  fontSize: "1rem",
                }}
              >
                {showPass ? "🙈" : "👁️"}
              </button>
            </div>
          </div>

          <button type="submit" style={submitStyle} disabled={loading}>
            {loading ? "⏳ Signing in..." : "Sign In →"}
          </button>
        </form>

        <p
          style={{
            textAlign: "center",
            fontSize: "0.83rem",
            color: "#555",
            marginTop: "1.5rem",
          }}
        >
          Don't have an account?{" "}
          <Link to="/register" style={{ color: "#FF5C00", fontWeight: 600 }}>
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
