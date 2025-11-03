// src/components/product/ProductCard.jsx

import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useWishlist from '../../hooks/useWishlist';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const ProductCard = ({ product }) => {
  const { addToWishlist } = useWishlist();

  const handleWishlistClick = (e) => {
    e.preventDefault(); // Prevent navigating to product page
    e.stopPropagation(); // Stop event from bubbling up
    
    addToWishlist({
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      productPrice: product.discountedPrice || product.price,
    });
    
    // toast.success('Added to Wishlist!'); // <-- THIS LINE IS REMOVED
  };

  return (
    <Card as={Link} to={`/product/${product.id}`} className="h-100 text-decoration-none shadow-sm border-0 product-card">
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={product.imageUrl} // Fetched from your backend
          alt={product.name}
          style={{ height: '300px', objectFit: 'cover' }}
        />
        {/* Wishlist Button - Interactive */}
        <Button
          variant="light"
          className="position-absolute top-0 end-0 m-2 rounded-circle"
          onClick={handleWishlistClick}
          style={{ zIndex: 2 }}
        >
          <i className="bi bi-heart text-danger"></i>
        </Button>
      </div>
      <Card.Body className="p-3">
        {/* Brand */}
        {product.brand && (
          <Card.Title as="h6" className="fw-bold text-dark mb-1 text-truncate">
            {product.brand}
          </Card.Title>
        )}
        
        {/* Name */}
        <Card.Text className="text-muted mb-2 text-truncate" style={{ fontSize: '0.9rem' }}>
          {product.name}
        </Card.Text>

        {/* Pricing */}
        <div className="d-flex align-items-center">
          <span className="fw-bold fs-6 me-2">
            {formatCurrency(product.discountedPrice || product.price)}
          </span>
          {product.discountedPrice && (
            <span className="text-muted text-decoration-line-through me-2" style={{ fontSize: '0.8rem' }}>
              {formatCurrency(product.price)}
            </span>
          )}
          {product.discountedPrice && (
            <span className="text-danger fw-bold" style={{ fontSize: '0.8rem' }}>
              ({Math.round(((product.price - product.discountedPrice) / product.price) * 100)}% OFF)
            </span>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default ProductCard;