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
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center"
        style={{
          width: '35px',
          height: '35px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontSize: '14px',
          fontWeight: 'bold',
          boxShadow: '0 2px 8px rgba(102, 126, 234, 0.3)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(1.1) rotate(360deg)';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.6)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
          e.currentTarget.style.boxShadow = '0 2px 8px rgba(102, 126, 234, 0.3)';
        }}
      >
        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
      </div>
      <span style={{ fontSize: '10px', marginTop: '4px', fontWeight: '600' }}>Profile</span>
    </div>
  } 
  id="profile-dropdown"
  align="end"
  className="mx-2"
>
  {/* Enhanced Profile Header */}
  <div 
    className="px-4 py-3 border-bottom"
    style={{
      background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%)',
      minWidth: '320px'
    }}
  >
    <div className="d-flex align-items-center">
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center me-3 position-relative"
        style={{ 
          width: '55px', 
          height: '55px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          fontSize: '22px',
          fontWeight: 'bold',
          boxShadow: '0 6px 20px rgba(102, 126, 234, 0.4)'
        }}
      >
        {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
        <div 
          className="position-absolute bottom-0 end-0 rounded-circle bg-success"
          style={{ 
            width: '14px', 
            height: '14px',
            border: '2px solid white'
          }}
        ></div>
      </div>
      <div className="flex-grow-1">
        <div className="fw-bold mb-1" style={{ fontSize: '16px', color: '#1f2937' }}>
          {user?.firstName} {user?.lastName}
        </div>
        <div style={{ fontSize: '12px', color: '#6b7280' }} className="d-flex align-items-center mb-1">
          <i className="bi bi-envelope-fill me-1" style={{ fontSize: '10px' }}></i>
          <span className="text-truncate" style={{ maxWidth: '200px' }}>{user?.email}</span>
        </div>
        {user?.phone && (
          <div style={{ fontSize: '11px', color: '#6b7280' }} className="d-flex align-items-center">
            <i className="bi bi-telephone-fill me-1" style={{ fontSize: '10px' }}></i>
            {user.phone}
          </div>
        )}
      </div>
    </div>
  </div>

  {/* Menu Items */}
  <div className="py-2">
    {isAdmin ? (
      <NavDropdown.Item 
        as={Link} 
        to="/admin"
        className="d-flex align-items-center py-3 px-4"
        style={{ transition: 'all 0.3s ease' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, rgba(102, 126, 234, 0.12), rgba(118, 75, 162, 0.12))';
          e.currentTarget.style.paddingLeft = '28px';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '';
          e.currentTarget.style.paddingLeft = '1.5rem';
        }}
      >
        <div 
          className="rounded-circle d-flex align-items-center justify-content-center me-3"
          style={{
            width: '38px',
            height: '38px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: '0 4px 10px rgba(102, 126, 234, 0.3)'
          }}
        >
          <i className="bi bi-speedometer2 fs-6"></i>
        </div>
        <div>
          <div className="fw-bold" style={{ fontSize: '14px', color: '#1f2937' }}>Admin Dashboard</div>
          <small className="text-muted" style={{ fontSize: '11px' }}>Manage your platform</small>
        </div>
      </NavDropdown.Item>
    ) : (
      <NavDropdown.Item 
        as={Link} 
        to="/account"
        className="d-flex align-items-center py-3 px-4"
        style={{ transition: 'all 0.3s ease' }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'linear-gradient(to right, rgba(102, 126, 234, 0.12), rgba(118, 75, 162, 0.12))';
          e.currentTarget.style.paddingLeft = '28px';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '';
          e.currentTarget.style.paddingLeft = '1.5rem';
        }}
      >
        <div 
          className="rounded-circle d-flex align-items-center justify-content-center me-3"
          style={{
            width: '38px',
            height: '38px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            boxShadow: '0 4px 10px rgba(102, 126, 234, 0.3)'
          }}
        >
          <i className="bi bi-speedometer2 fs-6"></i>
        </div>
        <div>
          <div className="fw-bold" style={{ fontSize: '14px', color: '#1f2937' }}>Dashboard</div>
          <small className="text-muted" style={{ fontSize: '11px' }}>View your activity</small>
        </div>
      </NavDropdown.Item>
    )}

    <NavDropdown.Item 
      as={Link} 
      to="/account/profile"
      className="d-flex align-items-center py-3 px-4"
      style={{ transition: 'all 0.3s ease' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'linear-gradient(to right, rgba(240, 147, 251, 0.12), rgba(245, 87, 108, 0.12))';
        e.currentTarget.style.paddingLeft = '28px';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '';
        e.currentTarget.style.paddingLeft = '1.5rem';
      }}
    >
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center me-3"
        style={{
          width: '38px',
          height: '38px',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          color: 'white',
          boxShadow: '0 4px 10px rgba(240, 147, 251, 0.3)'
        }}
      >
        <i className="bi bi-person-fill fs-6"></i>
      </div>
      <div>
        <div className="fw-bold" style={{ fontSize: '14px', color: '#1f2937' }}>Profile Settings</div>
        <small className="text-muted" style={{ fontSize: '11px' }}>Edit your information</small>
      </div>
    </NavDropdown.Item>
    
    <NavDropdown.Item 
      as={Link} 
      to="/account/orders"
      className="d-flex align-items-center py-3 px-4"
      style={{ transition: 'all 0.3s ease' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'linear-gradient(to right, rgba(16, 185, 129, 0.12), rgba(5, 150, 105, 0.12))';
        e.currentTarget.style.paddingLeft = '28px';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '';
        e.currentTarget.style.paddingLeft = '1.5rem';
      }}
    >
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center me-3"
        style={{
          width: '38px',
          height: '38px',
          background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
          color: 'white',
          boxShadow: '0 4px 10px rgba(16, 185, 129, 0.3)'
        }}
      >
        <i className="bi bi-box-seam-fill fs-6"></i>
      </div>
      <div>
        <div className="fw-bold" style={{ fontSize: '14px', color: '#1f2937' }}>My Orders</div>
        <small className="text-muted" style={{ fontSize: '11px' }}>Track & manage orders</small>
      </div>
    </NavDropdown.Item>

    <NavDropdown.Item 
      as={Link} 
      to="/account/addresses"
      className="d-flex align-items-center py-3 px-4"
      style={{ transition: 'all 0.3s ease' }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = 'linear-gradient(to right, rgba(79, 172, 254, 0.12), rgba(0, 242, 254, 0.12))';
        e.currentTarget.style.paddingLeft = '28px';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = '';
        e.currentTarget.style.paddingLeft = '1.5rem';
      }}
    >
      <div 
        className="rounded-circle d-flex align-items-center justify-content-center me-3"
        style={{
          width: '38px',
          height: '38px',
          background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          color: 'white',
          boxShadow: '0 4px 10px rgba(79, 172, 254, 0.3)'
        }}
      >
        <i className="bi bi-geo-alt-fill fs-6"></i>
      </div>
      <div>
        <div className="fw-bold" style={{ fontSize: '14px', color: '#1f2937' }}>My Addresses</div>
        <small className="text-muted" style={{ fontSize: '11px' }}>Manage saved addresses</small>
      </div>
    </NavDropdown.Item>
  </div>
  
  <NavDropdown.Divider className="my-2" />
  
  {/* Logout Button */}
  <div className="px-3 py-2">
    <button
      onClick={handleLogout}
      className="btn w-100 d-flex align-items-center justify-content-center py-2"
      style={{
        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 4px 12px rgba(239, 68, 68, 0.3)'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = '0 8px 20px rgba(239, 68, 68, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(239, 68, 68, 0.3)';
      }}
    >
      <i className="bi bi-box-arrow-right me-2 fs-6"></i>
      Logout
    </button>
  </div>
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