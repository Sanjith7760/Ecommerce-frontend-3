// src/pages/NotFoundPage.jsx

import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <Container className="my-5 text-center">
      <Row className="justify-content-center">
        <Col md={8} lg={6}>
          <div className="p-5 bg-light rounded-3">
            <h1 className="display-1 fw-bold text-primary">404</h1>
            <h2 className="mb-3">Page Not Found</h2>
            <p className="lead text-muted mb-4">
              Oops! The page you are looking for does not exist. It might have
              been moved or deleted.
            </p>
            <Button as={Link} to="/" variant="primary" size="lg">
              <i className="bi bi-house-fill me-2"></i>
              Go Back Home
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default NotFoundPage;