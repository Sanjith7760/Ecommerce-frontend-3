// src/context/AuthContext.jsx

import { createContext, useState, useEffect, useContext } from 'react';
import { loginUser } from '../services/authService';
import api from '../services/api';

// 1. Create the context
export const AuthContext = createContext(null);

// 2. Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isLoading, setIsLoading] = useState(true);

  // 3. Effect to load user from localStorage on app start
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
      // Set the token for all future API requests
      api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setIsLoading(false);
  }, []);

  // 4. Login function
  const login = async (email, password) => {
    // The role is determined by the login form, not sent to backend
    const response = await loginUser({ email, password });
    
    // Your LoginResponse DTO
    const { token, ...userData } = response.data; 

    // Store in state
    setUser(userData);
    setToken(token);
    
    // Store in localStorage
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', token);
    
    // Set for all future API requests
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  // 5. Register function (Note: we don't auto-login after register)
  const register = async (userData) => {
    // We'll import `registerUser` from your service in a real component
    // For now, this is just a placeholder.
    // await registerUser(userData);
    console.log('Register function called with:', userData);
    // In the RegisterPage, we will call `authService.registerUser`
  };

  // 6. Logout function
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
  };

  const value = {
    user,
    token,
    isLoading,
    isAuthenticated: !!user,
    isAdmin: user?.role === 'ADMIN',
    login,
    register, // We'll build this out in the RegisterPage
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!isLoading && children}
    </AuthContext.Provider>
  );
};