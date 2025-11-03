// src/pages/checkout/PaymentFailedPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';

const PaymentFailedPage = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('order_id');
  const reason = searchParams.get('reason');

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <Card className="text-center shadow-lg border-0 p-4">
            <Card.Body>
              <i className="bi bi-x-circle-fill text-danger" style={{ fontSize: '80px' }}></i>
              <h1 className="mt-3">Payment Failed</h1>
              <p className="lead text-muted">
                Unfortunately, we were unable to process your payment.
              </p>
              <hr />
              {reason && <p><strong>Reason:</strong> {reason}</p>}
              {orderId && <p><strong>Order ID:</strong> {orderId}</p>}
              
              <div className="d-grid gap-2 d-sm-flex justify-content-center mt-4">
                <Button as={Link} to="/cart" variant="primary" size="lg">
                  Try Again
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

export default PaymentFailedPage;