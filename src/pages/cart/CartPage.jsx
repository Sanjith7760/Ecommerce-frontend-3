// src/pages/cart/CartPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button, Image, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useCart from '../../hooks/useCart';
import AppSpinner from '../../components/common/AppSpinner';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const CartPage = () => {
  const { cart, isLoading, updateItemQuantity, removeItemFromCart } = useCart();

  if (isLoading && !cart.cartItems.length) {
    return <AppSpinner />;
  }

  if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
    return (
      <Container className="text-center my-5">
        <div className="p-5 bg-light rounded-3">
          <h2>Your Bag is Empty</h2>
          <p className="lead text-muted">Looks like you haven't added anything to your bag yet.</p>
          <Button as={Link} to="/" variant="primary" size="lg">
            SHOP NOW
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">My Bag ({cart.totalItems} Items)</h2>
      <Row>
        {/* Cart Items */}
        <Col lg={8}>
          {cart.cartItems.map((item) => (
            <Card key={item.productId} className="mb-3 shadow-sm border-0">
              <Card.Body>
                <Row className="g-3">
                  {/* Image */}
                  <Col md={3} lg={2}>
                    <Image src={item.productImage} fluid rounded />
                  </Col>
                  
                  {/* Details */}
                  <Col md={5} lg={6}>
                    <h5 className="mb-1">{item.productName}</h5>
                    <p className="text-muted small">Product ID: {item.productId}</p>
                    <h6 className="fw-bold">{formatCurrency(item.productPrice)}</h6>
                  </Col>
                  
                  {/* Quantity & Remove */}
                  <Col md={4} lg={4} className="d-flex flex-column align-items-start align-items-md-end">
                    <Form.Select
                      value={item.quantity}
                      onChange={(e) => updateItemQuantity(item.productId, Number(e.target.value))}
                      style={{ width: '100px' }}
                      className="mb-2"
                      disabled={isLoading}
                    >
                      {[...Array(10).keys()].map(i => (
                        <option key={i + 1} value={i + 1}>Qty: {i + 1}</option>
                      ))}
                    </Form.Select>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => removeItemFromCart(item.productId)}
                      disabled={isLoading}
                    >
                      <i className="bi bi-trash-fill me-1"></i> Remove
                    </Button>
                  </Col>
                </Row>
              </Card.Body>
            </Card>
          ))}
        </Col>

        {/* Order Summary */}
        <Col lg={4}>
          <Card className="shadow-sm border-0 position-sticky" style={{ top: '100px' }}>
            <Card.Body className="p-4">
              <h4 className="mb-3">Price Details</h4>
              <hr />
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Total MRP</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Discount on MRP</span>
                <span className="text-success">- {formatCurrency(0)}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span className="text-muted">Convenience Fee</span>
                <span className="text-success">FREE</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5">
                <span>Total Amount</span>
                <span>{formatCurrency(cart.totalPrice)}</span>
              </div>

              <div className="d-grid mt-4">
                <Button as={Link} to="/checkout" variant="primary" size="lg" disabled={isLoading}>
                  PLACE ORDER
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartPage;