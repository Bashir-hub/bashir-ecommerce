// ============================================================
// context/AuthContext.jsx — Authentication Global State
//
// Updated to work with user-specific cart switching.
// When user logs in  → switches to their own cart
// When user logs out → clears cart and switches to guest cart
// ============================================================

import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

export function AuthProvider({ children }) {

  // Stores the logged-in user's data (null = not logged in)
  const [user,    setUser]    = useState(null);

  // True while checking if user is already logged in on load
  const [loading, setLoading] = useState(true);

  // Reference to cart's switchUserCart function
  // We store it here so AuthContext can call it
  const [cartSwitcher, setCartSwitcher] = useState(null);

  // ── Register cart switcher ──
  // CartContext calls this to give AuthContext access
  // to the switchUserCart function
  const registerCartSwitcher = useCallback((fn) => {
    setCartSwitcher(() => fn);
  }, []);

  // Check if user is already logged in when app first loads
  useEffect(() => {
    const checkLoggedIn = async () => {
      const token = localStorage.getItem('access_token');

      if (token) {
        try {
          const response = await api.get('/api/users/profile/');
          setUser(response.data);
        } catch (error) {
          localStorage.removeItem('access_token');
          localStorage.removeItem('refresh_token');
          setUser(null);
        }
      }
      setLoading(false);
    };

    checkLoggedIn();
  }, []);

  // ── Login Function ──
  const login = async (email, password) => {
    try {
      // Send credentials to Django JWT endpoint
      const response = await api.post('/api/users/login/', {
        email,
        password,
      });

      // Save tokens to localStorage
      localStorage.setItem('access_token',  response.data.access);
      localStorage.setItem('refresh_token', response.data.refresh);

      // Fetch user profile after successful login
      const profileResponse = await api.get('/api/users/profile/');
      const userData = profileResponse.data;
      setUser(userData);

      // Switch to this user's specific cart
      if (cartSwitcher) {
        cartSwitcher(userData.email);
      }

      return { success: true };

    } catch (error) {
      return {
        success : false,
        message : error.response?.data?.detail || 'Invalid email or password.',
      };
    }
  };

  // ── Logout Function ──
  // Clears tokens, user data and switches back to guest cart
  const logout = () => {
    // Remove tokens from localStorage
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');

    // Switch back to guest cart (empty cart for next user)
    if (cartSwitcher) {
      cartSwitcher(null);
    }

    // Clear user state
    setUser(null);

    // Redirect to home page
    window.location.href = '/';
  };

  // ── Register Function ──
  const register = async (userData) => {
    try {
      await api.post('/api/users/register/', userData);
      return { success: true };
    } catch (error) {
      return {
        success : false,
        errors  : error.response?.data || {},
      };
    }
  };

  // ── Update User in State ──
  const updateUser = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  // Values available to ALL components
  const value = {
    user,
    loading,
    login,
    logout,
    register,
    updateUser,
    isLoggedIn         : !!user,
    registerCartSwitcher,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// Custom hook
export function useAuth() {
  return useContext(AuthContext);
}

export default AuthContext;
