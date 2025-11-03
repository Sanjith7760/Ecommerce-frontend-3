// src/routes/AdminRoute.jsx

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import AppSpinner from '../components/common/AppSpinner';

const AdminRoute = () => {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <AppSpinner />;
  }

  if (!user) {
    // 1. Not logged in at all
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return user.role === 'ADMIN' ? (
    <Outlet /> // 2. They are logged in AND are an admin
  ) : (
    // 3. They are logged in, but are NOT an admin
    <Navigate to="/" replace />
  );
};

export default AdminRoute;