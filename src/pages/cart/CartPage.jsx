// src/pages/cart/CartPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button, Image, Form, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import AppSpinner from '../../components/common/AppSpinner';
import toast from 'react-hot-toast';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const CartPage = () => {
  const { cart, isLoading, updateItemQuantity, removeItemFromCart } = useCart();

  const handleRemove = (productId, productName) => {
    removeItemFromCart(productId);
    toast.success(`${productName} removed from bag`, {
      icon: '🗑️',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  if (isLoading && !cart.cartItems?.length) {
    return <AppSpinner />;
  }

  if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
    return (
      <Container className="my-5">
        <div 
          className="text-center p-5 bg-white rounded shadow-sm"
          style={{
            animation: 'fadeIn 0.5s ease-out'
          }}
        >
          <div 
            className="mb-4"
            style={{
              animation: 'bounce 2s ease-in-out infinite'
            }}
          >
            <i 
              className="bi bi-bag-x" 
              style={{ 
                fontSize: '120px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            ></i>
          </div>
          <h2 className="fw-bold mb-3">Your Bag is Empty</h2>
          <p className="lead text-muted mb-4">
            Looks like you haven't added anything to your bag yet. Start shopping now!
          </p>
          <Button 
            as={Link} 
            to="/products" 
            size="lg"
            className="px-5 py-3 fw-bold"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '50px',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <i className="bi bi-shop me-2"></i>
            Shop Now
          </Button>
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
        `}</style>
      </Container>
    );
  }

  const calculateSavings = () => {
    // Mock calculation - you can enhance this with actual discount logic
    return cart.totalPrice * 0.1; // 10% savings
  };

  return (
    <Container className="my-5">
      {/* Header */}
      <div className="mb-4">
        <h2 className="fw-bold">
          <i className="bi bi-bag-fill me-2" style={{ color: '#667eea' }}></i>
          Shopping Bag
        </h2>
        <p className="text-muted mb-0">
          <Badge bg="primary" className="me-2">{cart.totalItems}</Badge>
          {cart.totalItems === 1 ? 'Item' : 'Items'} in your bag
        </p>
      </div>

      <Row>
        {/* Cart Items */}
        <Col lg={8}>
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center bg-light p-3 rounded">
              <span className="fw-semibold">
                <i className="bi bi-shield-check text-success me-2"></i>
                Safe and Secure Payments
              </span>
              <span className="text-muted small">100% Original Products</span>
            </div>
          </div>

          {cart.cartItems.map((item, index) => (
            <Card 
              key={item.productId} 
              className="mb-3 border-0 shadow-sm overflow-hidden"
              style={{
                borderRadius: '15px',
                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateX(5px)';
                e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              <Card.Body className="p-4">
                <Row className="g-3 align-items-center">
                  {/* Image */}
                  <Col md={2} xs={3}>
                    <Link to={`/product/${item.productId}`}>
                      <div 
                        className="position-relative overflow-hidden rounded"
                        style={{ 
                          paddingTop: '130%',
                          background: '#f8f9fa'
                        }}
                      >
                        <Image 
                          src={item.productImage} 
                          alt={item.productName}
                          className="position-absolute top-0 start-0 w-100 h-100"
                          style={{ 
                            objectFit: 'cover',
                            transition: 'transform 0.3s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                      </div>
                    </Link>
                  </Col>
                  
                  {/* Details */}
                  <Col md={5} xs={9}>
                    <Link 
                      to={`/product/${item.productId}`}
                      className="text-decoration-none"
                    >
                      <h5 className="mb-2 fw-bold text-dark">{item.productName}</h5>
                    </Link>
                    <div className="mb-2">
                      <span className="badge bg-light text-dark me-2">
                        <i className="bi bi-tag-fill me-1"></i>
                        Product ID: {item.productId}
                      </span>
                    </div>
                    <div className="d-flex align-items-center">
                      <span className="fw-bold fs-5 me-2" style={{ color: '#667eea' }}>
                        {formatCurrency(item.productPrice)}
                      </span>
                      <span className="text-muted text-decoration-line-through small">
                        {formatCurrency(item.productPrice * 1.2)}
                      </span>
                      <Badge bg="success" className="ms-2">17% OFF</Badge>
                    </div>
                  </Col>
                  
                  {/* Quantity & Actions */}
                  <Col md={5} className="text-md-end">
                    <div className="d-flex flex-column align-items-md-end align-items-start">
                      {/* Quantity Selector */}
                      <div className="mb-3">
                        <label className="small text-muted mb-1 d-block">Quantity</label>
                        <div 
                          className="d-inline-flex align-items-center border rounded-pill px-2"
                          style={{ background: '#f8f9fa' }}
                        >
                          <Button
                            variant="link"
                            className="text-decoration-none p-2"
                            onClick={() => updateItemQuantity(item.productId, item.quantity - 1)}
                            disabled={isLoading || item.quantity <= 1}
                            style={{ color: '#667eea' }}
                          >
                            <i className="bi bi-dash-circle-fill fs-5"></i>
                          </Button>
                          <span className="fw-bold mx-3" style={{ minWidth: '20px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <Button
                            variant="link"
                            className="text-decoration-none p-2"
                            onClick={() => updateItemQuantity(item.productId, item.quantity + 1)}
                            disabled={isLoading || item.quantity >= 10}
                            style={{ color: '#667eea' }}
                          >
                            <i className="bi bi-plus-circle-fill fs-5"></i>
                          </Button>
                        </div>
                      </div>

                      {/* Item Total */}
                      <div className="mb-2">
                        <span className="small text-muted me-2">Total:</span>
                        <span className="fw-bold fs-5" style={{ color: '#10b981' }}>
                          {formatCurrency(item.productPrice * item.quantity)}
                        </span>
                      </div>

                      {/* Remove Button */}
                      <Button
                        variant="link"
                        className="text-danger text-decoration-none p-0 fw-semibold"
                        onClick={() => handleRemove(item.productId, item.productName)}
                        disabled={isLoading}
                      >
                        <i className="bi bi-trash-fill me-1"></i>
                        Remove
                      </Button>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>

        {/* Order Summary */}
        <Col lg={4}>
          <Card 
            className="border-0 shadow-sm sticky-top"
            style={{ 
              top: '100px',
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}
          >
            <Card.Body className="p-4">
              <h5 className="fw-bold mb-4 d-flex align-items-center">
                <i className="bi bi-receipt-cutoff me-2" style={{ color: '#667eea' }}></i>
                Price Details
              </h5>
              
              <div className="mb-3">
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Total MRP</span>
                  <span className="fw-semibold">{formatCurrency(cart.totalPrice)}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Discount</span>
                  <span className="text-success fw-semibold">
                    - {formatCurrency(calculateSavings())}
                  </span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Delivery Charges</span>
                  <span className="text-success fw-semibold">
                    <del className="text-muted me-2">{formatCurrency(99)}</del>
                    FREE
                  </span>
                </div>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <span className="fw-bold fs-5">Total Amount</span>
                <span className="fw-bold fs-4" style={{ color: '#667eea' }}>
                  {formatCurrency(cart.totalPrice - calculateSavings())}
                </span>
              </div>

              <div className="alert alert-success d-flex align-items-center mb-4" role="alert">
                <i className="bi bi-check-circle-fill me-2"></i>
                <small>You will save {formatCurrency(calculateSavings())} on this order</small>
              </div>

              <div className="d-grid gap-2">
                <Button
                  as={Link}
                  to="/checkout"
                  size="lg"
                  disabled={isLoading}
                  className="fw-bold py-3"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <i className="bi bi-lock-fill me-2"></i>
                  Place Order
                </Button>

                <Button
                  as={Link}
                  to="/products"
                  variant="outline-secondary"
                  size="lg"
                  className="fw-semibold"
                  style={{ borderRadius: '12px' }}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Continue Shopping
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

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
      `}</style>
    </Container>
  );
};

export default CartPage;