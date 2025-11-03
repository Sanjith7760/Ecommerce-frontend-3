import api from './api';

export const getAdminDashboardStats = () => {
  return api.get('/api/admin/dashboard/stats');
};

export const getAllUsers = (page = 0, size = 10, sortBy = 'id') => {
  return api.get('/api/admin/users', {
    params: { page, size, sortBy },
  });
};