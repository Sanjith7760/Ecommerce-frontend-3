import api from './api';

export const createPayment = (paymentData) => {
  return api.post('/api/payments/create', paymentData);
};