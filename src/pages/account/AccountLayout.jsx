// src/pages/account/AccountLayout.jsx

import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';

const AccountLayout = () => {
  const { user, logout } = useAuth();

  return (
    <Container className="my-5">
      <Row>
        {/* Sidebar Navigation */}
        <Col md={3}>
          <div className="p-3 bg-light rounded shadow-sm">
            <div className="text-center mb-3">
              <i className="bi bi-person-circle fs-1"></i>
              <h5 className="mb-0">{user?.firstName} {user?.lastName}</h5>
              <small className="text-muted">{user?.email}</small>
            </div>
            <Nav variant="pills" className="flex-column">
              <Nav.Item>
                <Nav.Link as={NavLink} to="/account" end>
                  <i className="bi bi-grid-1x2-fill me-2"></i>Dashboard
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link as={NavLink} to="/account/profile">
                  <i className="bi bi-person-fill me-2"></i>Profile
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link as={NavLink} to="/account/orders">
                  <i className="bi bi-box-seam-fill me-2"></i>Orders
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link as={NavLink} to="/account/addresses" >
                  <i className="bi bi-geo-alt-fill me-2"></i>Addresses
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link onClick={logout} as="button" className="nav-link text-start">
                  <i className="bi bi-box-arrow-left me-2"></i>Logout
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </div>
        </Col>

        {/* Main Content */}
        <Col md={9}>
          <div className="p-3 p-md-4 bg-white rounded shadow-sm">
            {/* Renders the active sub-page (Dashboard, Profile, Orders) */}
            <Outlet />
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default AccountLayout;