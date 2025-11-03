// src/pages/account/OrderHistoryPage.jsx

import React, { useState, useEffect } from 'react';
import { Card, Badge, Button, Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getUserOrders } from '../../services/orderService';
import useAuth from '../../hooks/useAuth';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const OrderHistoryPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user?.id) {
        try {
          setIsLoading(true);
          const response = await getUserOrders(user.id, currentPage);
          const { orders, ...pageInfo } = response.data;
          setOrders(orders);
          setPageData(pageInfo);
        } catch (err) {
          setError('Failed to load your orders.');
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchOrders();
  }, [user, currentPage]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      PENDING: { bg: 'warning', icon: 'bi-clock-history' },
      CONFIRMED: { bg: 'info', icon: 'bi-check-circle' },
      SHIPPED: { bg: 'primary', icon: 'bi-truck' },
      DELIVERED: { bg: 'success', icon: 'bi-box-seam' },
      CANCELLED: { bg: 'danger', icon: 'bi-x-circle' },
    };
    return statusConfig[status] || { bg: 'secondary', icon: 'bi-question-circle' };
  };

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold mb-2">
          <i className="bi bi-box-seam-fill me-2" style={{ color: '#667eea' }}></i>
          My Orders
        </h2>
        <p className="text-muted mb-0">Track, return, or buy items again</p>
      </div>

      {orders.length > 0 ? (
        <div className="order-list">
          {orders.map((order, index) => {
            const statusConfig = getStatusBadge(order.status);
            return (
              <Card 
                key={order.id} 
                className="border-0 shadow-sm mb-4"
                style={{
                  borderRadius: '15px',
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                <Card.Body className="p-4">
                  <Row className="align-items-center">
                    {/* Order Info */}
                    <Col md={8}>
                      <div className="d-flex align-items-start">
                        <div 
                          className="rounded-circle d-flex align-items-center justify-content-center me-3"
                          style={{
                            width: '60px',
                            height: '60px',
                            background: `linear-gradient(135deg, ${statusConfig.bg === 'warning' ? '#fbbf24' : statusConfig.bg === 'success' ? '#10b981' : '#667eea'} 0%, ${statusConfig.bg === 'warning' ? '#f59e0b' : statusConfig.bg === 'success' ? '#059669' : '#764ba2'} 100%)`,
                            color: 'white',
                            fontSize: '24px'
                          }}
                        >
                          <i className={`bi ${statusConfig.icon}`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex align-items-center mb-2">
                            <h5 className="mb-0 fw-bold me-3">Order #{order.orderNumber}</h5>
                            <Badge bg={statusConfig.bg} className="px-3 py-2">
                              {order.status}
                            </Badge>
                          </div>
                          <p className="text-muted mb-2">
                            <i className="bi bi-calendar3 me-2"></i>
                            Placed on {formatDate(order.orderDate)}
                          </p>
                          <p className="mb-0">
                            <span className="text-muted me-2">Total:</span>
                            <span className="fw-bold fs-5" style={{ color: '#667eea' }}>
                              {formatCurrency(order.finalAmount)}
                            </span>
                          </p>
                        </div>
                      </div>
                    </Col>

                    {/* Actions */}
                    <Col md={4} className="text-md-end mt-3 mt-md-0">
                      <Button 
                        as={Link} 
                        to={`/account/order/${order.id}`}
                        className="px-4 py-2 fw-semibold"
                        style={{
                          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                          border: 'none',
                          borderRadius: '10px',
                          transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        <i className="bi bi-eye me-2"></i>
                        View Details
                      </Button>
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card 
          className="border-0 shadow-sm text-center p-5"
          style={{ borderRadius: '15px' }}
        >
          <div 
            className="mb-4"
            style={{
              animation: 'bounce 2s ease-in-out infinite'
            }}
          >
            <i 
              className="bi bi-box-seam" 
              style={{ 
                fontSize: '100px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            ></i>
          </div>
          <h3 className="fw-bold mb-3">No Orders Yet</h3>
          <p className="text-muted mb-4">You haven't placed any orders yet. Start shopping now!</p>
          <Button 
            as={Link} 
            to="/products"
            size="lg"
            className="px-5 py-3 fw-bold"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '50px'
            }}
          >
            <i className="bi bi-shop me-2"></i>
            Start Shopping
          </Button>
        </Card>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </>
  );
};

export default OrderHistoryPage;