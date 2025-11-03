// src/pages/account/OrderDetailPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Image, ListGroup, Badge } from 'react-bootstrap';
import { getOrderById } from '../../services/orderService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

// Helper to format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const OrderDetailPage = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setIsLoading(true);
        const response = await getOrderById(id);
        setOrder(response.data); // Your OrderDto
      } catch (err) {
        setError('Failed to load order details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  const getStatusBadge = (status) => {
    // ... (same as in OrderHistoryPage)
    switch (status) {
      case 'PENDING': return 'warning';
      case 'CONFIRMED': return 'info';
      case 'SHIPPED': return 'primary';
      case 'DELIVERED': return 'success';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  };

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!order) return <p>Order not found.</p>;

  return (
    <Container>
      <Button as={Link} to="/account/orders" variant="outline-secondary" size="sm" className="mb-3">
        <i className="bi bi-arrow-left me-2"></i>Back to Orders
      </Button>
      
      <h2 className="mb-3">Order Details</h2>
      
      <Card className="shadow-sm border-0 mb-4">
        <Card.Header className="bg-light p-3">
          <Row className="align-items-center">
            <Col md={4}>
              <span className="text-muted d-block">Order ID</span>
              <span className="fw-bold">{order.orderNumber}</span>
            </Col>
            <Col md={4}>
              <span className="text-muted d-block">Order Placed</span>
              <span className="fw-bold">{formatDate(order.orderDate)}</span>
            </Col>
            <Col md={4} className="text-md-end">
              <Badge bg={getStatusBadge(order.status)} className="fs-6 p-2">
                {order.status}
              </Badge>
            </Col>
          </Row>
        </Card.Header>
        <Card.Body className="p-4">
          <Row>
            {/* Shipping Info */}
            <Col md={6} className="mb-3">
              <h5>Shipping Address</h5>
              <p className="mb-0 fw-bold">{order.customerName}</p>
              <p className="text-muted mb-0">{order.shippingAddress}</p>
              <p className="text-muted mb-0">Phone: {order.customerPhone}</p>
            </Col>
            {/* Payment Info */}
            <Col md={6} className="mb-3">
              <h5>Payment Information</h5>
              <p className="text-muted mb-0">
                <strong>Method:</strong> {order.paymentMethod}
              </p>
              <p className="text-muted mb-0">
                <strong>Status:</strong> {order.paymentStatus}
              </p>
              <p className="text-muted mb-0">
                <strong>Transaction ID:</strong> {order.transactionId || 'N/A'}
              </p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <Row>
        {/* Items */}
        <Col lg={8}>
          <h4 className="mb-3">Items in this Order</h4>
          <ListGroup variant="flush">
            {order.orderItems.map(item => (
              <ListGroup.Item key={item.id} className="d-flex align-items-center p-3">
                <Image src={item.productImage} style={{ width: '80px' }} rounded />
                <div className="ms-3">
                  <h6 className="mb-0">{item.productName}</h6>
                  <small className="text-muted">SKU: {item.sku}</small>
                  <p className="mb-0">{formatCurrency(item.unitPrice)} x {item.quantity}</p>
                </div>
                <span className="ms-auto fw-bold fs-5">
                  {formatCurrency(item.itemTotal)}
                </span>
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>
        
        {/* Total Summary */}
        <Col lg={4}>
          <Card className="shadow-sm border-0" style={{ top: '20px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-3">Order Total</h4>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Subtotal</span>
                <span>{formatCurrency(order.totalAmount)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Shipping</span>
                <span>{formatCurrency(order.shippingAmount)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Tax</span>
                <span>{formatCurrency(order.taxAmount)}</span>
              </div>
               <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Discount</span>
                <span className="text-success">- {formatCurrency(order.discountAmount)}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total</span>
                <span>{formatCurrency(order.finalAmount)}</span>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default OrderDetailPage;