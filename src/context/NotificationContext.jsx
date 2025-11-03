// src/context/NotificationContext.jsx

import React, { createContext, useState, useEffect, useCallback, useContext } from 'react';
import useAuth from '../hooks/useAuth';
import { getNotificationsByRecipient } from '../services/notificationService';
import toast from 'react-hot-toast';

export const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { user, isAuthenticated } = useAuth();

  const fetchNotifications = useCallback(async () => {
    if (isAuthenticated && user?.email) {
      setIsLoading(true);
      try {
        const response = await getNotificationsByRecipient(user.email);
        
        // Sort by date, newest first
        const sortedNotifications = response.data.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setNotifications(sortedNotifications);
        
      } catch (error) {
        toast.error('Could not load notifications.');
        console.error('Fetch notifications error:', error);
      } finally {
        setIsLoading(false);
      }
    }
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchNotifications();
    } else {
      setNotifications([]); // Clear on logout
    }
  }, [isAuthenticated, fetchNotifications]);

  const unreadCount = notifications.filter(n => n.status !== 'READ').length; // Assuming a 'status' field

  const value = {
    notifications,
    isLoading,
    unreadCount, // This will be used for the badge
    fetchNotifications,
  };

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};

// Custom hook for easy access
export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};