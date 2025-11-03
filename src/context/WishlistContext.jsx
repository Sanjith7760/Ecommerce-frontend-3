// src/context/WishlistContext.jsx

import React, { createContext, useState, useEffect, useCallback } from 'react';
import useAuth from '../hooks/useAuth';
import * as wishlistService from '../services/wishlistService';
import toast from 'react-hot-toast';

export const WishlistContext = createContext(null);

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const fetchWishlist = useCallback(async () => {
    if (isAuthenticated) {
      setIsLoading(true);
      try {
        const response = await wishlistService.getWishlist(user.id);
        setWishlist(response.data);
      } catch (error) {
        toast.error('Could not load your wishlist.');
        console.error('Fetch wishlist error:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchWishlist();
    } else {
      setWishlist([]); // Clear wishlist on logout
    }
  }, [isAuthenticated, fetchWishlist]);

  // Helper to check if an item is in the wishlist
  const isItemInWishlist = (productId) => {
    return wishlist.some(item => item.productId === productId);
  };

  const addToWishlist = async (itemData) => {
    if (!isAuthenticated) {
      toast.error('Please log in to save to wishlist.');
      return;
    }
    if (isItemInWishlist(itemData.productId)) {
       toast.error('Item is already in your wishlist.');
       return;
    }
    
    setIsLoading(true);
    try {
      await wishlistService.addToWishlist(user.id, itemData);
      await fetchWishlist(); // Re-fetch the full list
      toast.success('Added to Wishlist!');
    } catch (error) {
      toast.error('Failed to add to wishlist.');
    } finally {
      setIsLoading(false);
    }
  };

  const removeFromWishlist = async (productId) => {
    if (!isAuthenticated) return;
    setIsLoading(true);
    try {
      await wishlistService.removeFromWishlist(user.id, productId);
      await fetchWishlist(); // Re-fetch the full list
      toast.success('Removed from Wishlist!');
    } catch (error) {
      toast.error('Failed to remove from wishlist.');
    } finally {
      setIsLoading(false);
    }
  };

  const value = {
    wishlist,
    itemCount: wishlist.length, // This updates the Header badge
    isLoading,
    addToWishlist,
    removeFromWishlist,
    isItemInWishlist,
    fetchWishlist,
  };

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
};