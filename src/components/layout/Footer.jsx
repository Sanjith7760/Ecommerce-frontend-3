// src/components/layout/Footer.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-dark text-white p-4 p-md-5 mt-auto">
      <div className="container">
        <div className="row">
          {/* Column 1: Categories */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="text-uppercase mb-3">Shop</h5>
            <ul className="list-unstyled">
              <li><Link to="/products?category=men" className="text-white text-decoration-none">Men</Link></li>
              <li><Link to="/products?category=women" className="text-white text-decoration-none">Women</Link></li>
              <li><Link to="/products?category=kids" className="text-white text-decoration-none">Kids</Link></li>
              <li><Link to="/products?category=home" className="text-white text-decoration-none">Home & Living</Link></li>
            </ul>
          </div>

          {/* Column 2: Useful Links */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="text-uppercase mb-3">Useful Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/account" className="text-white text-decoration-none">Your Account</Link></li>
              <li><Link to="/account/orders" className="text-white text-decoration-none">Track Orders</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none">Contact Us</Link></li>
              <li><Link to="/faq" className="text-white text-decoration-none">FAQ</Link></li>
            </ul>
          </div>

          {/* Column 3: About */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="text-uppercase mb-3">About Us</h5>
            <p>
              Your e-commerce platform, bringing you the latest trends
              from all your favorite brands.
            </p>
          </div>

          {/* Column 4: Social */}
          <div className="col-lg-3 col-md-6 mb-4">
            <h5 className="text-uppercase mb-3">Follow Us</h5>
            <div className="d-flex">
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white me-3 fs-4"><i className="bi bi-twitter"></i></a>
              <a href="#" className="text-white fs-4"><i className="bi bi-youtube"></i></a>
            </div>
          </div>
        </div>

        <hr className="bg-secondary" />

        <div className="row text-center text-md-start">
          <div className="col-md-6">
            <p>&copy; {new Date().getFullYear()} E-Commerce. All Rights Reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <ul className="list-inline mb-0">
              <li className="list-inline-item"><Link to="/privacy" className="text-white text-decoration-none">Privacy Policy</Link></li>
              <li className="list-inline-item"><Link to="/terms" className="text-white text-decoration-none">Terms of Use</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;