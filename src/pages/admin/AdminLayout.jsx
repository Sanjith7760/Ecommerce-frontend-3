// src/pages/admin/AdminLayout.jsx

import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/');
  };

  return (
    <Container fluid className="p-0">
      <Row className="g-0" style={{ minHeight: '100vh' }}>
        {/* Admin Sidebar */}
        <Col
          md={3}
          lg={2}
          className="bg-dark text-white d-flex flex-column position-sticky"
          style={{ 
            height: '100vh',
            top: 0,
            overflowY: 'auto',
            boxShadow: '2px 0 10px rgba(0,0,0,0.1)'
          }}
        >
          {/* Header */}
          <div className="p-4 border-bottom border-secondary">
            <div className="d-flex align-items-center mb-2">
              <div 
                className="d-flex align-items-center justify-content-center rounded-circle me-2"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontWeight: 'bold',
                  fontSize: '18px'
                }}
              >
                Wi
              </div>
              <h4 className="mb-0 fw-bold">Wi-Shop</h4>
            </div>
            <small className="text-muted">Admin Portal</small>
          </div>

          {/* Navigation Menu */}
          <Nav variant="pills" className="flex-column nav-pills-admin p-3 flex-grow-1">
            <Nav.Item className="mb-2">
              <Nav.Link 
                as={NavLink} 
                to="/admin" 
                end
                className="rounded d-flex align-items-center py-3"
              >
                <i className="bi bi-speedometer2 fs-5 me-3"></i>
                <span>Dashboard</span>
              </Nav.Link>
            </Nav.Item>
            
            <Nav.Item className="mb-2">
              <Nav.Link 
                as={NavLink} 
                to="/admin/users"
                className="rounded d-flex align-items-center py-3"
              >
                <i className="bi bi-people-fill fs-5 me-3"></i>
                <span>Users</span>
              </Nav.Link>
            </Nav.Item>
            
            <Nav.Item className="mb-2">
              <Nav.Link 
                as={NavLink} 
                to="/admin/products"
                className="rounded d-flex align-items-center py-3"
              >
                <i className="bi bi-box-seam-fill fs-5 me-3"></i>
                <span>Products</span>
              </Nav.Link>
            </Nav.Item>
            
            <Nav.Item className="mb-2">
              <Nav.Link 
                as={NavLink} 
                to="/admin/orders"
                className="rounded d-flex align-items-center py-3"
              >
                <i className="bi bi-receipt fs-5 me-3"></i>
                <span>Orders</span>
              </Nav.Link>
            </Nav.Item>
            
            <Nav.Item className="mb-2">
              <Nav.Link 
                as={NavLink} 
                to="/admin/inventory"
                className="rounded d-flex align-items-center py-3"
              >
                <i className="bi bi-boxes fs-5 me-3"></i>
                <span>Inventory</span>
              </Nav.Link>
            </Nav.Item>
          </Nav>
          
          {/* User Info & Logout */}
          <div className="p-3 border-top border-secondary">
            <div className="d-flex align-items-center mb-3">
              <div 
                className="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-2"
                style={{ width: '40px', height: '40px' }}
              >
                <i className="bi bi-person-circle fs-5"></i>
              </div>
              <div className="flex-grow-1">
                <div className="fw-bold small">{user?.firstName} {user?.lastName}</div>
                <small className="text-muted" style={{ fontSize: '11px' }}>
                  {user?.email}
                </small>
              </div>
            </div>
            <button 
              onClick={handleLogout}
              className="btn btn-outline-danger w-100 d-flex align-items-center justify-content-center"
              style={{ borderRadius: '8px' }}
            >
              <i className="bi bi-box-arrow-left me-2"></i>
              Logout
            </button>
          </div>
        </Col>

        {/* Main Admin Content */}
        <Col md={9} lg={10} className="bg-light" style={{ minHeight: '100vh' }}>
          <div className="p-4" style={{ maxHeight: '100vh', overflowY: 'auto' }}>
            <Outlet />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AdminLayout;