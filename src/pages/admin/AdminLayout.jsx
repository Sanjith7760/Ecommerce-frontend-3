// src/pages/admin/AdminLayout.jsx

import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';

const AdminLayout = () => {
  const { user, logout } = useAuth();

  return (
    <Container fluid>
      <Row style={{ minHeight: '100vh' }}>
        {/* Admin Sidebar */}
        <Col
          md={3}
          lg={2}
          className="bg-dark text-white p-3 d-flex flex-column"
        >
          <h4 className="mb-4">
            <i className="bi bi-shield-lock-fill me-2"></i>Admin Portal
          </h4>
          <Nav variant="pills" className="flex-column nav-pills-admin mb-auto">
            <Nav.Item>
              <Nav.Link as={NavLink} to="/admin" end>
                <i className="bi bi-speedometer2 me-2"></i>Dashboard
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={NavLink} to="/admin/users">
                <i className="bi bi-people-fill me-2"></i>Users
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={NavLink} to="/admin/products">
                <i className="bi bi-box-seam-fill me-2"></i>Products
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={NavLink} to="/admin/orders">
                <i className="bi bi-card-list me-2"></i>Orders
              </Nav.Link>
            </Nav.Item>
            <Nav.Item>
              <Nav.Link as={NavLink} to="/admin/inventory">
                <i className="bi bi-clipboard-data-fill me-2"></i>Inventory
              </Nav.Link>
            </Nav.Item>
          </Nav>
          
          {/* Footer of sidebar */}
          <hr className="text-secondary" />
          <div className="text-center">
            <small>{user?.email}</small>
            <div className="d-grid mt-2">
              <button onClick={logout} className="btn btn-outline-danger btn-sm">
                <i className="bi bi-box-arrow-left me-2"></i>Logout
              </button>
            </div>
          </div>
        </Col>

        {/* Main Admin Content */}
        <Col md={9} lg={10} className="bg-light p-4" style={{ maxHeight: '100vh', overflowY: 'auto' }}>
          {/* Renders the active admin sub-page */}
          <Outlet />
        </Col>
      </Row>
    </Container>
  );
};

export default AdminLayout;
// Add this style to your index.html <head> or a global CSS file
// to make the admin sidebar links look good
/*
<style>
  .nav-pills-admin .nav-link {
    color: #adb5bd;
  }
  .nav-pills-admin .nav-link:hover {
    color: #fff;
    background-color: #343a40;
  }
  .nav-pills-admin .nav-link.active {
    color: #000;
    background-color: #fff;
    font-weight: bold;
  }
</style>
*/