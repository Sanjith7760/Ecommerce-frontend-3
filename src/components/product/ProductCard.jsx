// src/components/product/ProductCard.jsx

import React, { useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import useWishlist from '../../hooks/useWishlist';
import useCart from '../../hooks/useCart';
import toast from 'react-hot-toast';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const ProductCard = ({ product }) => {
  const { addToWishlist, isItemInWishlist } = useWishlist();
  const { addItemToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);
  const isInWishlist = isItemInWishlist(product.id);

  const handleWishlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!isInWishlist) {
      addToWishlist({
        productId: product.id,
        productName: product.name,
        productImage: product.imageUrl,
        productPrice: product.discountedPrice || product.price,
      });
    }
  };

  const handleAddToBag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    addItemToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      productPrice: product.discountedPrice || product.price,
      quantity: 1,
    });

    toast.success('Added to Bag!', {
      icon: '🛍️',
      style: {
        borderRadius: '10px',
        background: '#10b981',
        color: '#fff',
      },
    });
  };

  const discountPercentage = product.discountedPrice 
    ? Math.round(((product.price - product.discountedPrice) / product.price) * 100)
    : 0;

  return (
    <Card 
      as={Link} 
      to={`/product/${product.id}`} 
      className="h-100 text-decoration-none shadow-sm border-0 product-card position-relative overflow-hidden"
      style={{ borderRadius: '15px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="position-relative" style={{ overflow: 'hidden' }}>
        {/* Product Image */}
        <Card.Img
          variant="top"
          src={product.imageUrl}
          alt={product.name}
          style={{ 
            height: '350px', 
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
          className={isHovered ? 'scale-110' : ''}
        />

        {/* Discount Badge */}
        {discountPercentage > 0 && (
          <Badge 
            bg="danger" 
            className="position-absolute top-0 start-0 m-3 px-3 py-2"
            style={{
              fontSize: '12px',
              fontWeight: 'bold',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
          >
            {discountPercentage}% OFF
          </Badge>
        )}
        
        {/* Wishlist Button */}
        <Button
          variant={isInWishlist ? "danger" : "light"}
          className="position-absolute top-0 end-0 m-3 rounded-circle d-flex align-items-center justify-content-center"
          onClick={handleWishlistClick}
          style={{ 
            width: '40px',
            height: '40px',
            zIndex: 2,
            background: isInWishlist ? '#ff4444' : 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            border: 'none',
            transition: 'all 0.3s ease',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}
        >
          <i className={`bi ${isInWishlist ? 'bi-heart-fill' : 'bi-heart'}`} style={{ color: isInWishlist ? 'white' : '#ff4444' }}></i>
        </Button>

        {/* Quick Add to Bag - Shows on Hover */}
        <div
          className="position-absolute bottom-0 start-0 w-100 p-3"
          style={{
            background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
            transform: isHovered ? 'translateY(0)' : 'translateY(100%)',
            transition: 'transform 0.3s ease',
            zIndex: 1
          }}
        >
          <Button
            onClick={handleAddToBag}
            className="w-100 fw-bold py-2"
            style={{
              background: 'white',
              color: '#667eea',
              border: 'none',
              borderRadius: '10px',
              transition: 'all 0.3s ease'
            }}
          >
            <i className="bi bi-bag-plus me-2"></i>
            Add to Bag
          </Button>
        </div>
      </div>

      <Card.Body className="p-3">
        {/* Brand */}
        {product.brand && (
          <Card.Title as="h6" className="fw-bold text-dark mb-1 text-uppercase" style={{ fontSize: '12px', letterSpacing: '0.5px' }}>
            {product.brand}
          </Card.Title>
        )}
        
        {/* Name */}
        <Card.Text className="text-muted mb-2 text-truncate" style={{ fontSize: '14px' }}>
          {product.name}
        </Card.Text>

        {/* Pricing */}
        <div className="d-flex align-items-center flex-wrap">
          <span className="fw-bold me-2" style={{ fontSize: '18px', color: '#667eea' }}>
            {formatCurrency(product.discountedPrice || product.price)}
          </span>
          {product.discountedPrice && (
            <>
              <span className="text-muted text-decoration-line-through me-2" style={{ fontSize: '14px' }}>
                {formatCurrency(product.price)}
              </span>
              <span className="text-success fw-semibold" style={{ fontSize: '12px' }}>
                ({discountPercentage}% OFF)
              </span>
            </>
          )}
        </div>

        {/* Stock Status */}
        {product.stockQuantity < 10 && product.stockQuantity > 0 && (
          <div className="mt-2">
            <Badge bg="warning" text="dark" style={{ fontSize: '10px' }}>
              Only {product.stockQuantity} left!
            </Badge>
          </div>
        )}
      </Card.Body>

      <style>{`
        .scale-110 {
          transform: scale(1.1);
        }
      `}</style>
    </Card>
  );
};

export default ProductCard;