// src/routes/AppRoutes.jsx

import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import AdminRoute from './AdminRoute';
import AddressPage from '../pages/account/AddressPage';
// Layouts
import MainLayout from '../components/layout/MainLayout';
import AccountLayout from '../pages/account/AccountLayout';
import AdminLayout from '../pages/admin/AdminLayout';

// Public Pages
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/auth/LoginPage';
import RegisterPage from '../pages/auth/RegisterPage';
import ProductListingPage from '../pages/ProductListingPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import NotFoundPage from '../pages/NotFoundPage';

// Cart & Wishlist (Publicly viewable, but actions are protected)
import CartPage from '../pages/cart/CartPage';
import WishlistPage from '../pages/cart/WishlistPage';

// Protected Checkout Pages
import CheckoutPage from '../pages/checkout/CheckoutPage';
import PaymentSuccessPage from '../pages/checkout/PaymentSuccessPage';
import PaymentFailedPage from '../pages/checkout/PaymentFailedPage';

// Protected User Account Pages
import UserDashboardPage from '../pages/account/UserDashboardPage';
import ProfilePage from '../pages/account/ProfilePage';
import OrderHistoryPage from '../pages/account/OrderHistoryPage';
import OrderDetailPage from '../pages/account/OrderDetailPage';

// Protected Admin Pages
import AdminDashboardPage from '../pages/admin/AdminDashboardPage';
import AdminUserManagement from '../pages/admin/AdminUserManagement';
import AdminProductManagement from '../pages/admin/AdminProductManagement';
import AdminOrderManagement from '../pages/admin/AdminOrderManagement';
import AdminInventoryManagement from '../pages/admin/AdminInventoryManagement';

const AppRoutes = () => {
  return (
    <Routes>
      {/* 1. Routes with MainLayout (Header & Footer) */}
      <Route element={<MainLayout />}>
        {/* Public */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/products" element={<ProductListingPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />

        {/* 2. Protected User Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/payment-success" element={<PaymentSuccessPage />} />
          <Route path="/payment-failed" element={<PaymentFailedPage />} />

          {/* User Account Dashboard */}
          <Route path="/account" element={<AccountLayout />}>
            <Route index element={<UserDashboardPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="orders" element={<OrderHistoryPage />} />
            <Route path="order/:id" element={<OrderDetailPage />} />
            <Route path="addresses" element={<AddressPage />} />
          </Route>
        </Route>

        {/* 3. Protected Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="users" element={<AdminUserManagement />} />
            <Route path="products" element={<AdminProductManagement />} />
            <Route path="orders" element={<AdminOrderManagement />} />
            <Route path="inventory" element={<AdminInventoryManagement />} />
          </Route>
        </Route>
        
        {/* 4. Not Found Page */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;