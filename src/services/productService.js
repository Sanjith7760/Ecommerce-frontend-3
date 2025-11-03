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

// FIX: Use category ID instead of name
export const getProductsByCategory = (categoryId, page = 0, size = 12) => {
  return api.get(`/api/products/category/${categoryId}`, {
    params: { page, size },
  });
};

// Search by keyword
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