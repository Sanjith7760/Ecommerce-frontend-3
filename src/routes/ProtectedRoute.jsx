// src/routes/ProtectedRoute.jsx

import { Navigate, Outlet, useLocation } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import AppSpinner from '../components/common/AppSpinner'; // A simple loading spinner

const ProtectedRoute = () => {
  const { user, isLoading } = useAuth(); // Get user state from global context
  const location = useLocation();

  if (isLoading) {
    // Wait while we check for a token
    return <AppSpinner />;
  }

  return user ? (
    <Outlet /> // User is logged in, so render the child page (e.g., CheckoutPage)
  ) : (
    // User is not logged in, redirect to /login
    <Navigate to="/login" state={{ from: location }} replace />
  );
};

export default ProtectedRoute;