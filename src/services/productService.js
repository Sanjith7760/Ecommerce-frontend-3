// src/services/productService.js

import api from './api';

export const getAllProducts = (page = 0, size = 12, sortBy = 'name') => {
  return api.get('/api/products', {
    params: { page, size, sortBy },
  });
};

export const getProductById = (productId) => {
  return api.get(`/api/products/${productId}`);
};

export const getActiveCategories = () => {
  return api.get('/api/categories/active');
};

// --- THIS IS THE NEW FUNCTION YOU WERE MISSING ---
export const getProductsByCategoryName = (categoryName, page = 0, size = 12) => {
  // This now correctly calls the backend endpoint with the category name
  return api.get(`/api/products/category/${categoryName}`, {
    params: { page, size },
  });
};

// This function is for searching by keyword
export const searchProducts = (keyword, page = 0, size = 12) => {
  return api.get('/api/products/search', {
    params: { keyword, page, size },
  });
};

// --- ADMIN FUNCTIONS ---

export const createProduct = (productData) => {
  return api.post('/api/products', productData);
};

export const updateProduct = (productId, productData) => {
  return api.put(`/api/products/${productId}`, productData);
};

export const deleteProduct = (productId) => {
  return api.delete(`/api/products/${productId}`);
};