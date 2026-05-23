// ============================================================
// pages/RegisterPage.jsx — Registration Page
// URL: /register
// ============================================================

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Toast from "../components/ui/Toast";

function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    password: "",
    password2: "",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // Clear error for this field when user types
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const result = await register(formData);

    if (result.success) {
      setToast({ message: "Account created! Please login.", type: "success" });
      setTimeout(() => navigate("/login"), 2000);
    } else {
      setErrors(result.errors || {});
      setToast({ message: "Please fix the errors below.", type: "error" });
      setLoading(false);
    }
  };

  // ── Styles ──

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "5rem 5vw 2rem",
    background: "#0A0A0A",
  };

  const cardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: "20px",
    padding: "2.8rem 2.5rem",
    width: "100%",
    maxWidth: "480px",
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

  const inputStyle = (hasError) => ({
    background: "rgba(255,255,255,0.04)",
    border: `1px solid ${hasError ? "rgba(255,68,68,0.5)" : "rgba(255,255,255,0.1)"}`,
    borderRadius: "10px",
    padding: "0.78rem 1rem",
    color: "#F0EDE6",
    fontSize: "0.9rem",
    fontFamily: "'DM Sans', sans-serif",
    outline: "none",
    width: "100%",
  });

  const errorStyle = {
    fontSize: "0.75rem",
    color: "#FF4444",
    marginTop: "2px",
  };

  const rowStyle = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "1rem",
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

        <div
          style={{
            fontFamily: "'Syne',sans-serif",
            fontSize: "1.6rem",
            fontWeight: 800,
            color: "#FF5C00",
            textAlign: "center",
            marginBottom: "0.5rem",
          }}
        >
          ShopHub
        </div>
        <p
          style={{
            textAlign: "center",
            fontSize: "0.85rem",
            color: "#555",
            marginBottom: "2rem",
          }}
        >
          Create your account
        </p>

        <form onSubmit={handleSubmit}>
          <div style={rowStyle}>
            <div style={groupStyle}>
              <label style={labelStyle}>First Name</label>
              <input
                style={inputStyle(errors.first_name)}
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                placeholder="Bashir"
                required
              />
              {errors.first_name && (
                <span style={errorStyle}>{errors.first_name}</span>
              )}
            </div>
            <div style={groupStyle}>
              <label style={labelStyle}>Last Name</label>
              <input
                style={inputStyle(errors.last_name)}
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                placeholder="Ibrahim"
                required
              />
              {errors.last_name && (
                <span style={errorStyle}>{errors.last_name}</span>
              )}
            </div>
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Email Address</label>
            <input
              style={inputStyle(errors.email)}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
            {errors.email && <span style={errorStyle}>{errors.email}</span>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Phone Number</label>
            <input
              style={inputStyle(errors.phone)}
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234 800 000 0000"
            />
            {errors.phone && <span style={errorStyle}>{errors.phone}</span>}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Password</label>
            <input
              style={inputStyle(errors.password)}
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a strong password"
              required
            />
            {errors.password && (
              <span style={errorStyle}>{errors.password}</span>
            )}
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Confirm Password</label>
            <input
              style={inputStyle(errors.password2)}
              type="password"
              name="password2"
              value={formData.password2}
              onChange={handleChange}
              placeholder="Repeat your password"
              required
            />
            {errors.password2 && (
              <span style={errorStyle}>{errors.password2}</span>
            )}
          </div>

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
              fontFamily: "'DM Sans',sans-serif",
              marginTop: "0.5rem",
            }}
            disabled={loading}
          >
            {loading ? "⏳ Creating Account..." : "Create Account →"}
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
          Already have an account?{" "}
          <Link to="/login" style={{ color: "#FF5C00", fontWeight: 600 }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
