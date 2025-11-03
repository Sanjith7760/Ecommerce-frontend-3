// src/pages/account/UserDashboardPage.jsx

import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { getUserDashboardStats } from '../../services/userService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const UserDashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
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

  const quickLinks = [
    {
      title: 'My Orders',
      icon: 'bi-box-seam-fill',
      color: '#667eea',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      link: '/account/orders',
      badge: stats?.pendingOrders || 0,
      badgeText: 'Pending',
      description: 'Track, return, or buy again'
    },
    {
      title: 'Profile Settings',
      icon: 'bi-person-fill',
      color: '#f093fb',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      link: '/account/profile',
      description: 'Edit your profile information'
    },
    {
      title: 'Addresses',
      icon: 'bi-geo-alt-fill',
      color: '#4facfe',
      gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      link: '/account/addresses',
      badge: stats?.addressesCount || 0,
      badgeText: 'Saved',
      description: 'Manage your saved addresses'
    },
    {
      title: 'Wishlist',
      icon: 'bi-heart-fill',
      color: '#fa709a',
      gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      link: '/wishlist',
      badge: stats?.wishlistItems || 0,
      badgeText: 'Items',
      description: 'Your saved favorite items'
    }
  ];

  return (
    <>
      {/* Welcome Header */}
      <div className="mb-4">
        <h2 className="fw-bold mb-2">
          <span 
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Welcome back, {user.firstName}! 👋
          </span>
        </h2>
        <p className="text-muted mb-0">Here's what's happening with your account</p>
      </div>

      {/* Stats Cards */}
      <Row className="g-4 mb-4">
        <Col md={3} sm={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <Card.Body className="p-4 text-center">
              <i className="bi bi-box-seam fs-1 mb-3" style={{ color: '#667eea' }}></i>
              <h3 className="fw-bold mb-1">{stats?.totalOrders || 0}</h3>
              <p className="text-muted mb-0 small">Total Orders</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(5, 150, 105, 0.1) 100%)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(16, 185, 129, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <Card.Body className="p-4 text-center">
              <i className="bi bi-check-circle fs-1 mb-3 text-success"></i>
              <h3 className="fw-bold mb-1">{stats?.deliveredOrders || 0}</h3>
              <p className="text-muted mb-0 small">Delivered</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(249, 115, 22, 0.1) 100%)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(251, 146, 60, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <Card.Body className="p-4 text-center">
              <i className="bi bi-currency-rupee fs-1 mb-3 text-warning"></i>
              <h3 className="fw-bold mb-1">{formatCurrency(stats?.totalSpent || 0)}</h3>
              <p className="text-muted mb-0 small">Total Spent</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3} sm={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1) 0%, rgba(219, 39, 119, 0.1) 100%)',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(236, 72, 153, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '';
            }}
          >
            <Card.Body className="p-4 text-center">
              <i className="bi bi-star-fill fs-1 mb-3 text-danger"></i>
              <h3 className="fw-bold mb-1">{stats?.loyaltyPoints || 0}</h3>
              <p className="text-muted mb-0 small">Loyalty Points</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <div className="mb-3">
        <h4 className="fw-bold mb-4">Quick Actions</h4>
      </div>

      <Row className="g-4">
        {quickLinks.map((item, index) => (
          <Col md={6} key={index}>
            <Card 
              as={Link}
              to={item.link}
              className="border-0 shadow-sm text-decoration-none h-100"
              style={{
                borderRadius: '15px',
                transition: 'all 0.3s ease',
                background: 'white'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
                e.currentTarget.style.background = item.gradient;
                e.currentTarget.querySelector('.card-title').style.color = 'white';
                e.currentTarget.querySelector('.card-text').style.color = 'rgba(255,255,255,0.9)';
                e.currentTarget.querySelector('i').style.color = 'white';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
                e.currentTarget.style.background = 'white';
                e.currentTarget.querySelector('.card-title').style.color = '';
                e.currentTarget.querySelector('.card-text').style.color = '';
                e.currentTarget.querySelector('i').style.color = item.color;
              }}
            >
              <Card.Body className="p-4 d-flex align-items-center">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '60px',
                    height: '60px',
                    background: item.gradient,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <i className={`bi ${item.icon} fs-3 text-white`}></i>
                </div>
                <div className="flex-grow-1">
                  <Card.Title className="mb-1 fw-bold" style={{ transition: 'color 0.3s ease' }}>
                    {item.title}
                  </Card.Title>
                  <Card.Text className="text-muted small mb-0" style={{ transition: 'color 0.3s ease' }}>
                    {item.description}
                  </Card.Text>
                </div>
                {item.badge > 0 && (
                  <Badge 
                    pill 
                    className="px-3 py-2"
                    style={{
                      background: item.gradient,
                      fontSize: '14px'
                    }}
                  >
                    {item.badge} {item.badgeText}
                  </Badge>
                )}
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </>
  );
};

export default UserDashboardPage;