// src/pages/cart/WishlistPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useWishlist from '../../hooks/useWishlist';
import useCart from '../../hooks/useCart';
import AppSpinner from '../../components/common/AppSpinner';
import toast from 'react-hot-toast';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const WishlistPage = () => {
  const { wishlist, isLoading: wishlistLoading, removeFromWishlist } = useWishlist();
  const { addItemToCart, isLoading: cartLoading } = useCart();

  const handleMoveToBag = (item) => {
    // 1. Add to cart
    addItemToCart({
      productId: item.productId,
      productName: item.productName,
      productImage: item.productImage,
      productPrice: item.productPrice,
      quantity: 1,
    });
    // 2. Remove from wishlist
    removeFromWishlist(item.productId);
    
    toast.success('Moved to Bag!');
  };

  if (wishlistLoading) {
    return <AppSpinner />;
  }

  if (!wishlist || wishlist.length === 0) {
    return (
      <Container className="text-center my-5">
        <div className="p-5 bg-light rounded-3">
          <h2>Your Wishlist is Empty</h2>
          <p className="lead text-muted">Add items that you like to your wishlist. Review them anytime and easily move them to the bag.</p>
          <Button as={Link} to="/" variant="primary" size="lg">
            CONTINUE SHOPPING
          </Button>
        </div>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <h2 className="mb-4">My Wishlist ({wishlist.length} Items)</h2>
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {wishlist.map((item) => (
          <Col key={item.productId}>
            <Card className="h-100 shadow-sm border-0 position-relative">
              {/* Remove Button */}
              <Button
                variant="light"
                className="position-absolute top-0 end-0 m-2 rounded-circle z-index-1"
                size="sm"
                onClick={() => removeFromWishlist(item.productId)}
                disabled={wishlistLoading}
              >
                <i className="bi bi-x-lg"></i>
              </Button>
              
              <Link to={`/product/${item.productId}`} className="text-decoration-none text-dark">
                <Card.Img
                  variant="top"
                  src={item.productImage}
                  alt={item.productName}
                  style={{ height: '250px', objectFit: 'cover' }}
                />
                <Card.Body className="p-3">
                  <h6 className="fw-bold text-truncate mb-1">{item.productName}</h6>
                  <p className="fw-bold mb-2">{formatCurrency(item.productPrice)}</p>
                </Card.Body>
              </Link>
              
              {/* Move to Bag Button */}
              <Card.Footer className="bg-white border-0 p-3">
                <Button
                  variant="outline-primary"
                  className="w-100 fw-bold"
                  onClick={() => handleMoveToBag(item)}
                  disabled={cartLoading}
                >
                  MOVE TO BAG
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default WishlistPage;