import api from './api';

export const getLowStockItems = () => {
  return api.get('/api/inventory/low-stock');
};

export const getInventorySummary = () => {
  return api.get('/api/inventory/status');
};