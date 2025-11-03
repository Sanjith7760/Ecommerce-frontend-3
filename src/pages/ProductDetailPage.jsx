// src/pages/ProductDetailPage.jsx

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Image, Button, Badge } from 'react-bootstrap';
import { getProductById } from '../services/productService';
import useCart from '../hooks/useCart'; // Mock hook
import useWishlist from '../hooks/useWishlist'; // Mock hook
import AppSpinner from '../components/common/AppSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import toast from 'react-hot-toast';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

const ProductDetailPage = () => {
  const { id } = useParams(); // Get product ID from the URL
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addItemToCart } = useCart();
  const { addToWishlist } = useWishlist();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await getProductById(id);
        setProduct(response.data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load product details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addItemToCart({
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      productPrice: product.discountedPrice || product.price,
      quantity: 1,
    });
    toast.success('Added to Bag!');
  };
  
  const handleAddToWishlist = () => {
     addToWishlist({
      productId: product.id,
      productName: product.name,
      productImage: product.imageUrl,
      productPrice: product.discountedPrice || product.price,
    });
    toast.success('Added to Wishlist!');
  };

  if (isLoading) {
    return <AppSpinner />;
  }

  if (error) {
    return <Container className="my-5"><ErrorAlert message={error} /></Container>;
  }

  if (!product) {
    return <Container className="my-5"><p>Product not found.</p></Container>;
  }

  return (
    <Container className="my-5">
      <Row className="g-5">
        {/* Product Image */}
        <Col md={6}>
          <Image src={product.imageUrl} alt={product.name} fluid rounded />
        </Col>

        {/* Product Details */}
        <Col md={6}>
          {/* Brand */}
          <h5 className="text-muted">{product.brand}</h5>
          
          {/* Name */}
          <h1 className="display-6 fw-bold">{product.name}</h1>
          
          {/* Category */}
          <Link to={`/products?category=${product.categoryId}`} className="text-decoration-none">
            <Badge bg="light" text="dark" className="mb-3 fs-6">
              {product.categoryName}
            </Badge>
          </Link>

          {/* Description */}
          <p className="lead">{product.description}</p>

          {/* Pricing */}
          <div className="d-flex align-items-center mb-3">
            <span className="fw-bold fs-3 me-3">
              {formatCurrency(product.discountedPrice || product.price)}
            </span>
            {product.discountedPrice && (
              <span className="text-muted text-decoration-line-through me-3 fs-5">
                {formatCurrency(product.price)}
              </span>
            )}
            {product.discountedPrice && (
              <span className="text-danger fw-bold fs-5">
                ({Math.round(((product.price - product.discountedPrice) / product.price) * 100)}% OFF)
              </span>
            )}
          </div>
          
          <p className="text-success">inclusive of all taxes</p>

          {/* Action Buttons */}
          <div className="d-grid gap-3 d-sm-flex">
            <Button 
              variant="primary" 
              size="lg" 
              className="flex-grow-1"
              onClick={handleAddToCart}
            >
              <i className="bi bi-bag-plus-fill me-2"></i>ADD TO BAG
            </Button>
            <Button 
              variant="outline-secondary" 
              size="lg" 
              className="flex-grow-1"
              onClick={handleAddToWishlist}
            >
              <i className="bi bi-heart-fill me-2 text-danger"></i>WISHLIST
            </Button>
          </div>
          
          {/* Stock Info */}
          <div className="mt-4">
            {product.stockQuantity > 0 ? (
               <p className="text-success fw-bold">
                 <i className="bi bi-check-circle-fill me-2"></i>
                 In Stock (Only {product.stockQuantity} left!)
               </p>
            ) : (
               <p className="text-danger fw-bold">
                 <i className="bi bi-x-circle-fill me-2"></i>
                 Out of Stock
               </p>
            )}
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetailPage;