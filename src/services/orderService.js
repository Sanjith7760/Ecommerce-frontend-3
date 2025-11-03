import api from './api';

export const createOrder = (orderData) => {
  return api.post('/api/orders', orderData);
};

export const getUserOrders = (userId, page = 0, size = 10) => {
  return api.get(`/api/order-history/user/${userId}`, {
    params: { page, size },
  });
};

export const getOrderById = (orderId) => {
  return api.get(`/api/orders/${orderId}`);
};

export const getAllOrders = (page = 0, size = 10) => {
  return api.get('/api/orders', {
    params: { page, size, sortBy: 'orderDate' },
  });
};

export const updateOrderStatus = (orderId, status) => {
  return api.put(`/api/orders/${orderId}/status`, null, {
    params: { status },
  });
};