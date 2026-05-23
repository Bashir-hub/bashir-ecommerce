// ============================================================
// pages/ProfilePage.jsx — User Profile Page
// Allows user to view and update their profile details.
// URL: /profile
// ============================================================

import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../utils/api";
import Toast from "../components/ui/Toast";

function ProfilePage() {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    first_name: user?.first_name || "",
    last_name: user?.last_name || "",
    phone: user?.phone || "",
    address: user?.address || "",
    city: user?.city || "",
    state: user?.state || "",
    country: user?.country || "",
  });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.put("/api/users/profile/", formData);
      updateUser(response.data.user);
      setToast({ message: "Profile updated successfully!", type: "success" });
    } catch (error) {
      setToast({ message: "Failed to update profile.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const pageStyle = {
    padding: "6rem 5vw 4rem",
    maxWidth: "700px",
    margin: "0 auto",
  };

  const cardStyle = {
    background: "#111",
    border: "1px solid rgba(255,255,255,0.06)",
    borderRadius: "16px",
    padding: "2.5rem",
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
    fontFamily: "'DM Sans',sans-serif",
    outline: "none",
    width: "100%",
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
          My Profile
        </h1>
      </div>

      <div style={cardStyle}>
        {/* Email (read-only) */}
        <div style={{ ...groupStyle, marginBottom: "1.5rem" }}>
          <label style={labelStyle}>Email Address</label>
          <div
            style={{
              ...inputStyle,
              opacity: 0.5,
              cursor: "not-allowed",
              display: "flex",
              alignItems: "center",
            }}
          >
            {user?.email}
          </div>
          <span style={{ fontSize: "0.72rem", color: "#444" }}>
            Email cannot be changed
          </span>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={rowStyle}>
            <div style={groupStyle}>
              <label style={labelStyle}>First Name</label>
              <input
                style={inputStyle}
                type="text"
                name="first_name"
                value={formData.first_name}
                onChange={handleChange}
                required
              />
            </div>
            <div style={groupStyle}>
              <label style={labelStyle}>Last Name</label>
              <input
                style={inputStyle}
                type="text"
                name="last_name"
                value={formData.last_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Phone Number</label>
            <input
              style={inputStyle}
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+234 800 000 0000"
            />
          </div>

          <div
            style={{
              borderTop: "1px solid rgba(255,255,255,0.07)",
              margin: "1.5rem 0",
              paddingTop: "1.5rem",
            }}
          >
            <div
              style={{
                fontFamily: "'Syne',sans-serif",
                fontWeight: 700,
                color: "#F0EDE6",
                marginBottom: "1rem",
                fontSize: "0.95rem",
              }}
            >
              Default Delivery Address
            </div>
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Street Address</label>
            <textarea
              style={{ ...inputStyle, minHeight: "80px", resize: "vertical" }}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="House number, street name..."
            />
          </div>

          <div style={rowStyle}>
            <div style={groupStyle}>
              <label style={labelStyle}>City</label>
              <input
                style={inputStyle}
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Lagos"
              />
            </div>
            <div style={groupStyle}>
              <label style={labelStyle}>State</label>
              <input
                style={inputStyle}
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Lagos State"
              />
            </div>
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Country</label>
            <input
              style={inputStyle}
              type="text"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="Nigeria"
            />
          </div>

          <button
            type="submit"
            style={{
              background: "#FF5C00",
              color: "#fff",
              border: "none",
              borderRadius: "40px",
              padding: "0.85rem 2rem",
              fontSize: "0.9rem",
              fontWeight: 700,
              cursor: loading ? "not-allowed" : "pointer",
              fontFamily: "'DM Sans',sans-serif",
              opacity: loading ? 0.7 : 1,
              marginTop: "0.5rem",
            }}
            disabled={loading}
          >
            {loading ? "⏳ Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ProfilePage;
