// src/components/layout/Header.jsx

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Nav, Navbar, NavDropdown, Container, Badge } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';
import useCart from '../../hooks/useCart';
import useWishlist from '../../hooks/useWishlist';
import { useNotifications } from '../../context/NotificationContext';
import toast from 'react-hot-toast';
import NotificationDropdown from './NotificationDropdown';
import SearchBar from '../product/SearchBar';

const Header = () => {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { cart } = useCart();
  const { itemCount } = useWishlist(); // <-- FIX: Destructure itemCount
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top p-3">
      <Container fluid>
        {/* --- BRANDING CHANGED HERE --- */}
        <Navbar.Brand as={Link} to="/" className="fw-bold fs-3 text-primary d-flex align-items-center">
          <i className="bi bi-basket-fill me-2"></i>
          Wi-Shop
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        
        <Navbar.Collapse id="main-navbar-nav">
          {/* 2. Main Navigation Links */}
          <Nav className="me-auto fw-bold">
            <Nav.Link as={Link} to="/products?category=men">MEN</Nav.Link>
            <Nav.Link as={Link} to="/products?category=women">WOMEN</Nav.Link>
            <Nav.Link as={Link} to="/products?category=kids">KIDS</Nav.Link>
            <Nav.Link as={Link} to="/products?category=home">HOME & LIVING</Nav.Link>
          </Nav>

          {/* 3. Search Bar */}
          <SearchBar />

          {/* 4. Profile & Actions */}
          <Nav className="align-items-center">
             {isAuthenticated ? (
              <>
                <NavDropdown 
                  title={
                    <div className="text-center d-flex flex-column lh-1">
                      <i className="bi bi-person fs-4"></i>
                      <span className="small">Profile</span>
                    </div>
                  } 
                  id="profile-dropdown"
                  align="end"
                >
                  <NavDropdown.Header>
                    Welcome, {user?.firstName || 'User'}!
                  </NavDropdown.Header>
                  
                  {isAdmin ? (
                    <NavDropdown.Item as={Link} to="/admin">
                      <i className="bi bi-speedometer2 me-2"></i>Admin Dashboard
                    </NavDropdown.Item>
                  ) : (
                    <NavDropdown.Item as={Link} to="/account">
                      <i className="bi bi-person-circle me-2"></i>My Account
                    </NavDropdown.Item>
                  )}
                  
                  <NavDropdown.Item as={Link} to="/account/orders">
                    <i className="bi bi-box-seam me-2"></i>Orders
                  </NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item onClick={handleLogout}>
                    <i className="bi bi-box-arrow-right me-2"></i>Logout
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown 
                  title={
                    <div className="text-center d-flex flex-column lh-1 ms-3 position-relative">
                      <i className="bi bi-bell fs-4"></i>
                      <span className="small">Alerts</span>
                      {unreadCount > 0 && (
                        <Badge pill bg="danger" className="position-absolute top-0 start-50">
                          {unreadCount}
                        </Badge>
                      )}
                    </div>
                  } 
                  id="notification-dropdown"
                  align="end"
                >
                  <NotificationDropdown />
                </NavDropdown>
              </>
            ) : (
              <Nav.Link as={Link} to="/login" className="text-center d-flex flex-column lh-1">
                <i className="bi bi-person fs-4"></i>
                <span className="small">Login</span>
              </Nav.Link>
            )}

            <Nav.Link as={Link} to="/wishlist" className="text-center d-flex flex-column lh-1 ms-3 position-relative">
              <i className="bi bi-heart fs-4"></i>
              <span className="small">Wishlist</span>
              {/* --- WISHLIST COUNT FIX --- */}
              {itemCount > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-50">
                  {itemCount}
                </Badge>
              )}
            </Nav.Link>

            <Nav.Link as={Link} to="/cart" className="text-center d-flex flex-column lh-1 ms-3 position-relative">
              <i className="bi bi-bag fs-4"></i>
              <span className="small">Bag</span>
              {cart?.totalItems > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-50">
                  {cart.totalItems}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;