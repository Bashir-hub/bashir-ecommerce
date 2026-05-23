// ============================================================
// index.js — Application Entry Point
// This is the first file React reads when it starts.
// It mounts the entire app into the <div id="root">
// inside public/index.html
// ============================================================

import React from "react";
import ReactDOM from "react-dom/client";

// Import global CSS styles
import "./App.css";

// Import the root App component
import App from "./App.jsx";

// Find the <div id="root"> in public/index.html
// and inject the entire React app into it
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
