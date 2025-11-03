// src/pages/account/UserDashboardPage.jsx

import React, { useState, useEffect } from 'react';
import { Row, Col, Card, ListGroup, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { getUserDashboardStats } from '../../services/userService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const UserDashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] =useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (user?.id) {
        try {
          const response = await getUserDashboardStats(user.id);
          setStats(response.data);
        } catch (err) {
          setError('Failed to load dashboard statistics.');
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchStats();
  }, [user]);

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">Welcome, {user.firstName}!</h2>
      <Row>
        {/* Main Links */}
        <Col lg={8}>
          <Card className="shadow-sm border-0">
            <Card.Header as="h5" className="bg-white">
              My Account
            </Card.Header>
            <ListGroup variant="flush">
              <ListGroup.Item as={Link} to="/account/orders" action className="d-flex justify-content-between align-items-center">
                <div>
                  <i className="bi bi-box-seam-fill me-3 text-primary"></i>
                  My Orders
                </div>
                {stats?.pendingOrders > 0 && (
                  <Badge bg="warning" text="dark" pill>
                    {stats.pendingOrders} Pending
                  </Badge>
                )}
              </ListGroup.Item>
              <ListGroup.Item as={Link} to="/account/profile" action>
                <i className="bi bi-person-fill me-3 text-success"></i>
                Profile Information
              </ListGroup.Item>
              <ListGroup.Item as={Link} to="/account/addresses" action disabled>
                <i className="bi bi-geo-alt-fill me-3 text-danger"></i>
                Manage Addresses
              </ListGroup.Item>
              <ListGroup.Item as={Link} to="/wishlist" action className="d-flex justify-content-between align-items-center">
                 <div>
                  <i className="bi bi-heart-fill me-3 text-info"></i>
                  My Wishlist
                 </div>
                {stats?.wishlistItems > 0 && (
                  <Badge bg="info" pill>
                    {stats.wishlistItems}
                  </Badge>
                )}
              </ListGroup.Item>
            </ListGroup>
          </Card>
        </Col>
        
        {/* Stats Summary */}
        <Col lg={4}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h5 className="mb-3">Account Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total Orders:</span>
                <span className="fw-bold">{stats?.totalOrders || 0}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total Spent:</span>
                <span className="fw-bold">{formatCurrency(stats?.totalSpent || 0)}</span>
              </div>
              <div className="d-flex justify-content-between">
                <span className="text-muted">Loyalty Points:</span>
                <span className="fw-bold">{stats?.loyaltyPoints || 0}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default UserDashboardPage;