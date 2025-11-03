import api from './api';

export const getCart = (userId) => {
  return api.get(`/api/cart/user/${userId}`);
};

export const addItemToCart = (userId, itemData) => {
  const requestBody = {
    productId: itemData.productId,
    productName: itemData.productName,
    productPrice: itemData.productPrice,
    productImage: itemData.productImage,
    quantity: itemData.quantity,
  };
  return api.post(`/api/cart/user/${userId}/add`, requestBody);
};

export const updateItemQuantity = (userId, productId, quantity) => {
  return api.put(`/api/cart/user/${userId}/update-quantity`, null, {
    params: { productId, quantity },
  });
};

export const removeItemFromCart = (userId, productId) => {
  return api.delete(`/api/cart/user/${userId}/remove`, {
    params: { productId },
  });
};

export const clearCart = (userId) => {
  return api.delete(`/api/cart/user/${userId}/clear`);
};