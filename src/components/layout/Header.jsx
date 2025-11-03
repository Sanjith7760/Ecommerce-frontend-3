// src/components/layout/Header.jsx

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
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
  const { itemCount } = useWishlist();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully', {
      icon: '👋',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
    navigate('/');
  };

  // Helper to check if a nav link is active
  const isActive = (path) => {
    if (path === '/products' && location.pathname === '/products' && !location.search) {
      return true;
    }
    if (location.search.includes(`category=${path}`)) {
      return true;
    }
    return false;
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm sticky-top py-3" style={{ borderBottom: '2px solid #f0f0f0' }}>
      <Container fluid className="px-4">
        {/* Brand Logo */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <div className="d-flex align-items-center">
            <div 
              className="d-flex align-items-center justify-content-center rounded-circle me-2"
              style={{ 
                width: '50px', 
                height: '50px', 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                fontWeight: 'bold',
                fontSize: '24px',
                color: 'white',
                boxShadow: '0 4px 6px rgba(102, 126, 234, 0.3)',
                transition: 'transform 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'rotate(360deg)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'rotate(0deg)'}
            >
              Wi
            </div>
            <span className="fw-bold fs-3" style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '1px'
            }}>
              Shop
            </span>
          </div>
        </Navbar.Brand>
        
        <Navbar.Toggle aria-controls="main-navbar-nav" />
        
        <Navbar.Collapse id="main-navbar-nav">
          {/* Navigation Links */}
          <Nav className="me-auto ms-4">
            <Nav.Link 
              as={Link} 
              to="/products" 
              className={`fw-semibold mx-2 text-uppercase position-relative ${isActive('/products') ? 'text-primary' : ''}`}
              style={{ 
                fontSize: '13px', 
                letterSpacing: '0.5px',
                paddingBottom: '8px'
              }}
            >
              All Products
              {isActive('/products') && (
                <span 
                  className="position-absolute bottom-0 start-50 translate-middle-x"
                  style={{
                    width: '100%',
                    height: '3px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '3px'
                  }}
                />
              )}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/products?category=men" 
              className={`fw-semibold mx-2 text-uppercase position-relative ${isActive('men') ? 'text-primary' : ''}`}
              style={{ 
                fontSize: '13px', 
                letterSpacing: '0.5px',
                paddingBottom: '8px'
              }}
            >
              Men
              {isActive('men') && (
                <span 
                  className="position-absolute bottom-0 start-50 translate-middle-x"
                  style={{
                    width: '100%',
                    height: '3px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '3px'
                  }}
                />
              )}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/products?category=women" 
              className={`fw-semibold mx-2 text-uppercase position-relative ${isActive('women') ? 'text-primary' : ''}`}
              style={{ 
                fontSize: '13px', 
                letterSpacing: '0.5px',
                paddingBottom: '8px'
              }}
            >
              Women
              {isActive('women') && (
                <span 
                  className="position-absolute bottom-0 start-50 translate-middle-x"
                  style={{
                    width: '100%',
                    height: '3px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '3px'
                  }}
                />
              )}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/products?category=kids" 
              className={`fw-semibold mx-2 text-uppercase position-relative ${isActive('kids') ? 'text-primary' : ''}`}
              style={{ 
                fontSize: '13px', 
                letterSpacing: '0.5px',
                paddingBottom: '8px'
              }}
            >
              Kids
              {isActive('kids') && (
                <span 
                  className="position-absolute bottom-0 start-50 translate-middle-x"
                  style={{
                    width: '100%',
                    height: '3px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '3px'
                  }}
                />
              )}
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/products?category=home" 
              className={`fw-semibold mx-2 text-uppercase position-relative ${isActive('home') ? 'text-primary' : ''}`}
              style={{ 
                fontSize: '13px', 
                letterSpacing: '0.5px',
                paddingBottom: '8px'
              }}
            >
              Home & Living
              {isActive('home') && (
                <span 
                  className="position-absolute bottom-0 start-50 translate-middle-x"
                  style={{
                    width: '100%',
                    height: '3px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    borderRadius: '3px'
                  }}
                />
              )}
            </Nav.Link>
          </Nav>

          {/* Search Bar */}
          <SearchBar />

          {/* User Actions */}
          <Nav className="align-items-center ms-3">
            {isAuthenticated ? (
              <>
                <NavDropdown 
                  title={
                    <div className="d-flex flex-column align-items-center">
                      <i className="bi bi-person-circle fs-4"></i>
                      <span style={{ fontSize: '10px', marginTop: '2px' }}>Profile</span>
                    </div>
                  } 
                  id="profile-dropdown"
                  align="end"
                  className="mx-2"
                >
                  <NavDropdown.Header className="d-flex align-items-center">
                    <div 
                      className="rounded-circle bg-gradient d-flex align-items-center justify-content-center me-2"
                      style={{ 
                        width: '35px', 
                        height: '35px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white',
                        fontSize: '14px',
                        fontWeight: 'bold'
                      }}
                    >
                      {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                    </div>
                    <div>
                      <strong>{user?.firstName} {user?.lastName}</strong>
                      <div style={{ fontSize: '11px' }} className="text-muted">{user?.email}</div>
                    </div>
                  </NavDropdown.Header>
                  <NavDropdown.Divider />
                  
                  {isAdmin ? (
                    <NavDropdown.Item as={Link} to="/admin">
                      <i className="bi bi-speedometer2 me-2 text-primary"></i>
                      Admin Dashboard
                    </NavDropdown.Item>
                  ) : (
                    <NavDropdown.Item as={Link} to="/account">
                      <i className="bi bi-person-circle me-2 text-primary"></i>
                      My Account
                    </NavDropdown.Item>
                  )}
                  
                  <NavDropdown.Item as={Link} to="/account/orders">
                    <i className="bi bi-box-seam me-2 text-success"></i>
                    My Orders
                  </NavDropdown.Item>
                  
                  <NavDropdown.Divider />
                  
                  <NavDropdown.Item onClick={handleLogout} className="text-danger">
                    <i className="bi bi-box-arrow-right me-2"></i>
                    Logout
                  </NavDropdown.Item>
                </NavDropdown>

                <NavDropdown 
                  title={
                    <div className="d-flex flex-column align-items-center position-relative">
                      <i className="bi bi-bell fs-4"></i>
                      <span style={{ fontSize: '10px', marginTop: '2px' }}>Notifications</span>
                      {unreadCount > 0 && (
                        <Badge 
                          pill 
                          bg="danger" 
                          className="position-absolute" 
                          style={{ 
                            top: '-5px', 
                            right: '10px', 
                            fontSize: '9px',
                            minWidth: '18px',
                            height: '18px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {unreadCount}
                        </Badge>
                      )}
                    </div>
                  } 
                  id="notification-dropdown"
                  align="end"
                  className="mx-2"
                >
                  <NotificationDropdown />
                </NavDropdown>
              </>
            ) : (
              <Nav.Link as={Link} to="/login" className="d-flex flex-column align-items-center mx-2">
                <i className="bi bi-person-circle fs-4"></i>
                <span style={{ fontSize: '10px', marginTop: '2px' }}>Login</span>
              </Nav.Link>
            )}

            <Nav.Link as={Link} to="/wishlist" className="d-flex flex-column align-items-center mx-2 position-relative">
              <i className="bi bi-heart fs-4 text-danger"></i>
              <span style={{ fontSize: '10px', marginTop: '2px' }}>Wishlist</span>
              {itemCount > 0 && (
                <Badge 
                  pill 
                  bg="danger" 
                  className="position-absolute" 
                  style={{ 
                    top: '-5px', 
                    right: '10px', 
                    fontSize: '9px',
                    minWidth: '18px',
                    height: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {itemCount}
                </Badge>
              )}
            </Nav.Link>

            <Nav.Link as={Link} to="/cart" className="d-flex flex-column align-items-center mx-2 position-relative">
              <i className="bi bi-bag fs-4 text-success"></i>
              <span style={{ fontSize: '10px', marginTop: '2px' }}>Bag</span>
              {cart?.totalItems > 0 && (
                <Badge 
                  pill 
                  bg="success" 
                  className="position-absolute" 
                  style={{ 
                    top: '-5px', 
                    right: '10px', 
                    fontSize: '9px',
                    minWidth: '18px',
                    height: '18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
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