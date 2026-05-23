// ============================================================
// App.jsx — Root Component with All Routes
//
// Updated to connect AuthContext and CartContext together
// so each user has their own separate cart.
// ============================================================

import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';

import Navbar  from './components/layout/Navbar';
import Footer  from './components/layout/Footer';

import HomePage           from './pages/HomePage';
import ProductsPage       from './pages/ProductsPage';
import ProductDetailPage  from './pages/ProductDetailPage';
import CartPage           from './pages/CartPage';
import CheckoutPage       from './pages/CheckoutPage';
import LoginPage          from './pages/LoginPage';
import RegisterPage       from './pages/RegisterPage';
import OrdersPage         from './pages/OrdersPage';
import ProfilePage        from './pages/ProfilePage';
import PaymentVerifyPage  from './pages/PaymentVerifyPage';

import './App.css';


// ── Cart Connector ────────────────────────────────────────────
// Connects CartContext's switchUserCart to AuthContext
// so AuthContext can switch carts on login/logout.
// Must be inside BOTH providers to access both contexts.

function CartConnector() {
  const { registerCartSwitcher } = useAuth();
  const { switchUserCart }       = useCart();

  useEffect(() => {
    // Give AuthContext access to cart switching function
    registerCartSwitcher(switchUserCart);
  }, [registerCartSwitcher, switchUserCart]);

  // This component renders nothing — it just connects contexts
  return null;
}


// ── Protected Route ───────────────────────────────────────────
function ProtectedRoute({ children }) {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return children;
}


// ── Layout ────────────────────────────────────────────────────
function Layout({ children }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', minHeight:'100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
    </div>
  );
}


// ── App Routes ────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>

      {/* Public pages */}
      <Route path="/"               element={<Layout><HomePage /></Layout>} />
      <Route path="/products"       element={<Layout><ProductsPage /></Layout>} />
      <Route path="/products/:slug" element={<Layout><ProductDetailPage /></Layout>} />
      <Route path="/cart"           element={<Layout><CartPage /></Layout>} />
      <Route path="/login"          element={<LoginPage />} />
      <Route path="/register"       element={<RegisterPage />} />

      {/* Protected pages — login required */}
      <Route path="/checkout" element={
        <ProtectedRoute><Layout><CheckoutPage /></Layout></ProtectedRoute>
      }/>
      <Route path="/orders" element={
        <ProtectedRoute><Layout><OrdersPage /></Layout></ProtectedRoute>
      }/>
      <Route path="/profile" element={
        <ProtectedRoute><Layout><ProfilePage /></Layout></ProtectedRoute>
      }/>
      <Route path="/payment/verify/:reference" element={
        <ProtectedRoute><PaymentVerifyPage /></ProtectedRoute>
      }/>

      {/* 404 fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}


// ── Main App ──────────────────────────────────────────────────
function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          {/* Connects the two contexts so cart switches on login/logout */}
          <CartConnector />
          <AppRoutes />
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
