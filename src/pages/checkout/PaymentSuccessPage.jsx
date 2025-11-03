// src/pages/checkout/PaymentSuccessPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';

const PaymentSuccessPage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('order_id');
  const paymentId = searchParams.get('payment_id');

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="text-center shadow-lg border-0 p-4">
            <Card.Body>
              <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '80px' }}></i>
              <h1 className="mt-3">Payment Successful!</h1>
              <p className="lead text-muted">Thank you for your order.</p>
              <hr />
              <p><strong>Order ID:</strong> {orderId}</p>
              <p><strong>Payment ID:</strong> {paymentId}</p>
              
              <div className="d-grid gap-2 d-sm-flex justify-content-center mt-4">
                <Button as={Link} to="/account/orders" variant="primary" size="lg">
                  Track Your Order
                </Button>
                <Button as={Link} to="/" variant="outline-secondary" size="lg">
                  Continue Shopping
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default PaymentSuccessPage;