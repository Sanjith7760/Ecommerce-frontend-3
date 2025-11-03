// src/components/layout/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white mt-auto">
      <div className="container py-5">
        <div className="row g-4">
          {/* Column 1: About Wi-Shop */}
          <div className="col-lg-4 col-md-6">
            <div className="mb-3">
              <div 
                className="d-inline-flex align-items-center justify-content-center rounded-circle me-2"
                style={{ 
                  width: '40px', 
                  height: '40px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  fontWeight: 'bold',
                  fontSize: '18px'
                }}
              >
                Wi
              </div>
              <span className="fw-bold fs-5" style={{ 
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Wi-Shop
              </span>
            </div>
            <p className="text-light" style={{ lineHeight: '1.8' }}>
              Your ultimate destination for fashion, lifestyle, and home essentials. 
              Experience the joy of online shopping with Wi-Shop - where quality meets style.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-light fs-4" style={{ transition: 'color 0.3s' }}>
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-light fs-4" style={{ transition: 'color 0.3s' }}>
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-light fs-4" style={{ transition: 'color 0.3s' }}>
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-light fs-4" style={{ transition: 'color 0.3s' }}>
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Column 2: Shop Categories */}
          <div className="col-lg-2 col-md-6">
            <h5 className="text-uppercase mb-3 fw-bold">Shop</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/products" className="text-light text-decoration-none">All Products</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=men" className="text-light text-decoration-none">Men</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=women" className="text-light text-decoration-none">Women</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=kids" className="text-light text-decoration-none">Kids</Link>
              </li>
              <li className="mb-2">
                <Link to="/products?category=home" className="text-light text-decoration-none">Home & Living</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Customer Service */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-uppercase mb-3 fw-bold">Customer Service</h5>
            <ul className="list-unstyled">
              <li className="mb-2">
                <Link to="/account" className="text-light text-decoration-none">My Account</Link>
              </li>
              <li className="mb-2">
                <Link to="/account/orders" className="text-light text-decoration-none">Track Orders</Link>
              </li>
              <li className="mb-2">
                <Link to="/wishlist" className="text-light text-decoration-none">Wishlist</Link>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none">Help Center</a>
              </li>
              <li className="mb-2">
                <a href="#" className="text-light text-decoration-none">Returns & Refunds</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="col-lg-3 col-md-6">
            <h5 className="text-uppercase mb-3 fw-bold">Contact Us</h5>
            <ul className="list-unstyled">
              <li className="mb-2 d-flex align-items-start">
                <i className="bi bi-geo-alt-fill me-2 mt-1"></i>
                <span className="text-light">123 Fashion Street, Delhi, India</span>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <i className="bi bi-telephone-fill me-2"></i>
                <span className="text-light">+91 9876543210</span>
              </li>
              <li className="mb-2 d-flex align-items-center">
                <i className="bi bi-envelope-fill me-2"></i>
                <span className="text-light">support@wi-shop.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="bg-secondary my-4" />

        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0 text-light">
              &copy; {new Date().getFullYear()} Wi-Shop. All Rights Reserved.
            </p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <ul className="list-inline mb-0">
              <li className="list-inline-item">
                <Link to="/privacy" className="text-light text-decoration-none small">Privacy Policy</Link>
              </li>
              <li className="list-inline-item">|</li>
              <li className="list-inline-item">
                <Link to="/terms" className="text-light text-decoration-none small">Terms of Service</Link>
              </li>
              <li className="list-inline-item">|</li>
              <li className="list-inline-item">
                <a href="#" className="text-light text-decoration-none small">Shipping Policy</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;