// src/pages/account/AccountLayout.jsx

import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Nav, Card } from 'react-bootstrap';
import useAuth from '../../hooks/useAuth';
import toast from 'react-hot-toast';

const AccountLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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

  return (
    <Container className="my-5">
      <Row>
        {/* Sidebar Navigation */}
        <Col md={3}>
          <Card 
            className="border-0 shadow-sm sticky-top"
            style={{ 
              top: '100px',
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}
          >
            <Card.Body className="p-4">
              {/* User Info Header */}
              <div className="text-center mb-4 pb-3 border-bottom">
                <div 
                  className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                  style={{ 
                    width: '80px', 
                    height: '80px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    fontSize: '28px',
                    fontWeight: 'bold',
                    color: 'white',
                    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.3)'
                  }}
                >
                  {user?.firstName?.charAt(0)}{user?.lastName?.charAt(0)}
                </div>
                <h5 className="mb-1 fw-bold">{user?.firstName} {user?.lastName}</h5>
                <p className="text-muted small mb-0">{user?.email}</p>
              </div>

              {/* Navigation Menu */}
              <Nav variant="pills" className="flex-column">
                <Nav.Item className="mb-2">
                  <Nav.Link 
                    as={NavLink} 
                    to="/account" 
                    end
                    className="d-flex align-items-center py-3 px-3 rounded"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="bi bi-speedometer2 fs-5 me-3"></i>
                    <span className="fw-semibold">Dashboard</span>
                  </Nav.Link>
                </Nav.Item>

                <Nav.Item className="mb-2">
                  <Nav.Link 
                    as={NavLink} 
                    to="/account/profile"
                    className="d-flex align-items-center py-3 px-3 rounded"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="bi bi-person-fill fs-5 me-3"></i>
                    <span className="fw-semibold">Profile</span>
                  </Nav.Link>
                </Nav.Item>

                <Nav.Item className="mb-2">
                  <Nav.Link 
                    as={NavLink} 
                    to="/account/orders"
                    className="d-flex align-items-center py-3 px-3 rounded"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="bi bi-box-seam-fill fs-5 me-3"></i>
                    <span className="fw-semibold">Orders</span>
                  </Nav.Link>
                </Nav.Item>

                <Nav.Item className="mb-2">
                  <Nav.Link 
                    as={NavLink} 
                    to="/account/addresses"
                    className="d-flex align-items-center py-3 px-3 rounded"
                    style={{
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <i className="bi bi-geo-alt-fill fs-5 me-3"></i>
                    <span className="fw-semibold">Addresses</span>
                  </Nav.Link>
                </Nav.Item>

                <Nav.Item className="mt-3 pt-3 border-top">
                  <Nav.Link
                    onClick={handleLogout}
                    as="button"
                    className="nav-link text-start w-100 d-flex align-items-center py-3 px-3 rounded text-danger"
                    style={{
                      transition: 'all 0.3s ease',
                      background: 'transparent',
                      border: 'none'
                    }}
                  >
                    <i className="bi bi-box-arrow-left fs-5 me-3"></i>
                    <span className="fw-semibold">Logout</span>
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card.Body>
          </Card>
        </Col>

        {/* Main Content */}
        <Col md={9}>
          <div 
            className="bg-white rounded shadow-sm p-4"
            style={{ 
              borderRadius: '15px',
              minHeight: '500px',
              animation: 'fadeIn 0.5s ease-out'
            }}
          >
            <Outlet />
          </div>
        </Col>
      </Row>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .nav-pills .nav-link {
          color: #6c757d;
        }

        .nav-pills .nav-link:hover {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
          transform: translateX(5px);
        }

        .nav-pills .nav-link.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
        }

        .nav-pills .nav-link.text-danger:hover {
          background: rgba(255, 0, 0, 0.1);
          color: #dc3545 !important;
        }
      `}</style>
    </Container>
  );
};

export default AccountLayout;