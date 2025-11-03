import api from './api';

export const getUserById = (userId) => {
  return api.get(`/api/users/${userId}`);
};

export const getUserDashboardStats = (userId) => {
  return api.get(`/api/users/dashboard/stats/${userId}`);
};

export const updateUserProfile = (userId, profileData) => {
  return api.put(`/api/users/dashboard/profile/${userId}`, profileData);
};

export const changePassword = (userId, passwordData) => {
  return api.post(`/api/users/dashboard/change-password/${userId}`, passwordData);
};

export const toggleUserStatus = (userId) => {
  return api.patch(`/api/users/${userId}/toggle-status`);
};