// src/pages/cart/WishlistPage.jsx

import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useWishlist from '../../hooks/useWishlist';
import useCart from '../../hooks/useCart';
import AppSpinner from '../../components/common/AppSpinner';
import toast from 'react-hot-toast';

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
    addItemToCart({
      productId: item.productId,
      productName: item.productName,
      productImage: item.productImage,
      productPrice: item.productPrice,
      quantity: 1,
    });
    removeFromWishlist(item.productId);
    
    toast.success('Moved to Bag!', {
      icon: '🛍️',
      style: {
        borderRadius: '10px',
        background: '#10b981',
        color: '#fff',
      },
    });
  };

  const handleRemove = (item) => {
    removeFromWishlist(item.productId);
    toast.success('Removed from Wishlist', {
      icon: '💔',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    });
  };

  if (wishlistLoading) {
    return <AppSpinner />;
  }

  if (!wishlist || wishlist.length === 0) {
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
              className="bi bi-heart" 
              style={{ 
                fontSize: '120px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            ></i>
          </div>
          <h2 className="fw-bold mb-3">Your Wishlist is Empty</h2>
          <p className="lead text-muted mb-4">
            Save items that you like to your wishlist. Review them anytime and easily move them to the bag.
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
            Start Shopping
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

  return (
    <Container className="my-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-0">
            <i className="bi bi-heart-fill text-danger me-2"></i>
            My Wishlist
          </h2>
          <p className="text-muted mb-0">{wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}</p>
        </div>
        <Button 
          as={Link} 
          to="/products" 
          variant="outline-primary"
          className="px-4"
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add More
        </Button>
      </div>

      {/* Wishlist Grid */}
      <Row xs={1} sm={2} md={3} lg={4} className="g-4">
        {wishlist.map((item, index) => (
          <Col 
            key={item.productId}
            style={{
              animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`
            }}
          >
            <Card 
              className="h-100 border-0 shadow-sm position-relative overflow-hidden"
              style={{
                borderRadius: '15px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-10px)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.15)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '';
              }}
            >
              {/* Remove Button */}
              <Button
                variant="light"
                className="position-absolute top-0 end-0 m-2 rounded-circle d-flex align-items-center justify-content-center"
                size="sm"
                onClick={() => handleRemove(item)}
                disabled={wishlistLoading}
                style={{
                  width: '35px',
                  height: '35px',
                  zIndex: 10,
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  border: 'none',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 0, 0, 0.1)';
                  e.currentTarget.style.transform = 'scale(1.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                  e.currentTarget.style.transform = 'scale(1)';
                }}
              >
                <i className="bi bi-x-lg text-danger"></i>
              </Button>
              
              {/* Product Image */}
              <Link to={`/product/${item.productId}`} className="text-decoration-none">
                <div 
                  className="overflow-hidden"
                  style={{ height: '280px' }}
                >
                  <Card.Img
                    variant="top"
                    src={item.productImage}
                    alt={item.productName}
                    style={{ 
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.5s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  />
                </div>
                
                <Card.Body className="p-3">
                  <h6 className="fw-bold text-dark text-truncate mb-2">
                    {item.productName}
                  </h6>
                  <div className="d-flex align-items-center justify-content-between mb-3">
                    <span className="fw-bold fs-5" style={{ color: '#667eea' }}>
                      {formatCurrency(item.productPrice)}
                    </span>
                  </div>
                </Card.Body>
              </Link>
              
              {/* Move to Bag Button */}
              <Card.Footer className="bg-white border-0 p-3 pt-0">
                <Button
                  className="w-100 fw-bold py-2"
                  onClick={() => handleMoveToBag(item)}
                  disabled={cartLoading}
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
                  <i className="bi bi-bag-plus me-2"></i>
                  Move to Bag
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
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

export default WishlistPage;