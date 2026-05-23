// ============================================================
// components/ui/Spinner.jsx — Loading Spinner Component
// Shown while data is being fetched from the API
// ============================================================

import React from "react";

function Spinner({ size = "40px", color = "#FF5C00" }) {
  const containerStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "3rem",
    width: "100%",
  };

  const spinnerStyle = {
    width: size,
    height: size,
    border: `3px solid rgba(255,92,0,0.2)`,
    borderTop: `3px solid ${color}`,
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
  };

  return (
    <div style={containerStyle}>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg);   }
          to   { transform: rotate(360deg); }
        }
      `}</style>
      <div style={spinnerStyle} />
    </div>
  );
}

export default Spinner;
