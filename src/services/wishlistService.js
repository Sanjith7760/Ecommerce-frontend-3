import api from './api';

export const getWishlist = (userId) => {
  return api.get(`/api/wishlist/user/${userId}`);
};

export const addToWishlist = (userId, itemData) => {
  return api.post(`/api/wishlist/user/${userId}/add`, null, {
    params: {
      productId: itemData.productId,
      productName: itemData.productName,
      productImage: itemData.productImage,
      productPrice: itemData.productPrice,
    },
  });
};

export const removeFromWishlist = (userId, productId) => {
  return api.delete(`/api/wishlist/user/${userId}/remove`, {
    params: { productId },
  });
};