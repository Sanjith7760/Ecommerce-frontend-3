// src/context/CartContext.jsx

import React, { createContext, useState, useEffect, useCallback } from 'react';
import useAuth from '../hooks/useAuth';
import * as cartService from '../services/cartService';
import toast from 'react-hot-toast';

export const CartContext = createContext(null);

const initialCartState = {
  cartItems: [],
  totalPrice: 0,
  totalItems: 0,
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(initialCartState);
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();

  // Fetch cart from backend
  const fetchCart = useCallback(async () => {
    if (isAuthenticated) {
      setIsLoading(true);
      try {
        const response = await cartService.getCart(user.id);
        setCart(response.data);
      } catch (error) {
        // A 404 is normal if the user has no cart yet, create one.
        if (error.response && error.response.status === 404) {
           setCart(initialCartState);
        } else {
           toast.error('Could not load your cart.');
           console.error('Fetch cart error:', error);
        }
      } finally {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, user]);

  // Fetch cart on login
  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    } else {
      // User logged out, clear the cart
      setCart(initialCartState);
    }
  }, [isAuthenticated, fetchCart]);

  // Helper function to handle cart updates
  const handleCartUpdate = async (serviceCall) => {
    if (!isAuthenticated) {
      toast.error('Please log in to manage your cart.');
      return;
    }
    setIsLoading(true);
    try {
      const response = await serviceCall();
      setCart(response.data); // Update state with the new cart from backend
    } catch (error) {
      toast.error('Failed to update cart.');
      console.error('Cart update error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // --- Public Functions ---

  const addItemToCart = (itemData) => {
    handleCartUpdate(() => cartService.addItemToCart(user.id, itemData));
  };

  const updateItemQuantity = (productId, quantity) => {
    if (quantity < 1) {
      removeItemFromCart(productId);
      return;
    }
    handleCartUpdate(() =>
      cartService.updateItemQuantity(user.id, productId, quantity)
    );
  };

  const removeItemFromCart = (productId) => {
    handleCartUpdate(() => cartService.removeItemFromCart(user.id, productId));
  };

  const clearCart = () => {
     if (!isAuthenticated) return;
     setIsLoading(true);
     cartService.clearCart(user.id)
       .then(() => setCart(initialCartState))
       .catch(err => toast.error('Failed to clear cart.'))
       .finally(() => setIsLoading(false));
  };
  
  const value = {
    cart,
    isLoading,
    fetchCart,
    addItemToCart,
    updateItemQuantity,
    removeItemFromCart,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};