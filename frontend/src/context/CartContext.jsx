// ============================================================
// context/CartContext.jsx — Shopping Cart Global State
//
// IMPORTANT FIX:
// Cart is now stored per USER using their email as the key.
// This means each user has their own completely separate cart.
//
// Example:
//   user1@email.com → cart_user1@email.com in localStorage
//   user2@email.com → cart_user2@email.com in localStorage
//   Guest user      → cart_guest in localStorage
//
// When user logs in  → their own cart loads automatically
// When user logs out → their cart is saved, next user starts fresh
// ============================================================

import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from 'react';

// Create the cart context
const CartContext = createContext();

export function CartProvider({ children }) {

  // ── Get the cart storage key ──
  // Each user gets their own unique cart in localStorage
  // based on their email address stored in access token
  const getCartKey = () => {
    try {
      // Get the access token from localStorage
      const token = localStorage.getItem('access_token');

      if (token) {
        // JWT token has 3 parts separated by dots
        // The middle part (payload) contains user info
        // We decode it to get the user's email
        const payload = JSON.parse(atob(token.split('.')[1]));

        // Use email as unique key for this user's cart
        // Example: "cart_bashir@email.com"
        return `cart_${payload.email || payload.user_id}`;
      }
    } catch (e) {
      // If token decode fails use guest cart
    }

    // No token = guest user
    return 'cart_guest';
  };

  // ── Initialize cart from localStorage ──
  // Loads the correct cart for whoever is currently logged in
  const [cartItems, setCartItems] = useState(() => {
    try {
      // Get the cart key for current user
      const cartKey = getCartKey();

      // Load their specific cart from localStorage
      const saved = localStorage.getItem(cartKey);
      return saved ? JSON.parse(saved) : [];

    } catch {
      return [];
    }
  });

  // ── Current cart key state ──
  // Tracks which user's cart is currently loaded
  const [cartKey, setCartKey] = useState(getCartKey);

  // ── Save cart to localStorage whenever it changes ──
  // Saves to the CURRENT USER's specific cart key
  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cartItems));
  }, [cartItems, cartKey]);

  // ── Switch cart when user changes ──
  // This runs when the access token changes
  // (i.e. when user logs in or logs out)
  useEffect(() => {
    const handleStorageChange = () => {
      // Get the new cart key after login/logout
      const newCartKey = getCartKey();

      if (newCartKey !== cartKey) {
        // Save current cart before switching
        localStorage.setItem(cartKey, JSON.stringify(cartItems));

        // Switch to new user's cart key
        setCartKey(newCartKey);

        // Load the new user's cart
        try {
          const saved = localStorage.getItem(newCartKey);
          setCartItems(saved ? JSON.parse(saved) : []);
        } catch {
          setCartItems([]);
        }
      }
    };

    // Listen for localStorage changes (login/logout events)
    window.addEventListener('storage', handleStorageChange);

    // Also check on focus (when user switches tabs)
    window.addEventListener('focus', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', handleStorageChange);
    };
  }, [cartKey, cartItems]);

  // ── Add Item to Cart ──
  const addToCart = (product, quantity = 1) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        // Increase quantity if already in cart
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      // Add new item to cart
      return [
        ...prev,
        {
          id        : product.id,
          name      : product.name,
          price     : product.price,
          image_url : product.image_url,
          slug      : product.slug,
          quantity,
        },
      ];
    });
  };

  // ── Remove Item from Cart ──
  const removeFromCart = (productId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  // ── Update Item Quantity ──
  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // ── Clear Entire Cart ──
  // Called after successful order placement
  const clearCart = () => setCartItems([]);

  // ── Switch User Cart ──
  // Called from AuthContext when user logs in or out
  // Loads the correct cart for the new user
  const switchUserCart = (userEmail) => {
    // Save current cart first
    localStorage.setItem(cartKey, JSON.stringify(cartItems));

    // Build new cart key
    const newKey = userEmail ? `cart_${userEmail}` : 'cart_guest';
    setCartKey(newKey);

    // Load new user's cart
    try {
      const saved = localStorage.getItem(newKey);
      setCartItems(saved ? JSON.parse(saved) : []);
    } catch {
      setCartItems([]);
    }
  };

  // ── Computed Values ──

  // Total number of items (sum of all quantities)
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Total price of all items
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Check if a specific product is in the cart
  const isInCart = (productId) =>
    cartItems.some((item) => item.id === productId);

  // Values available to all components
  const value = {
    cartItems,
    cartCount,
    cartTotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    isInCart,
    switchUserCart,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Custom hook
export function useCart() {
  return useContext(CartContext);
}

export default CartContext;
