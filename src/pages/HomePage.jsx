// src/pages/HomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/ui/HeroSection'; // <-- IMPORTED

const HomePage = () => {
  return (
    <div>
      <HeroSection /> {/* <-- USED HERE */}
      
      {/* "Shop By Category" Section */}
      <div className="container my-5">
        <h2 className="text-center mb-4">Shop By Category</h2>
        <div className="row g-4">
          <div className="col-md-3">
            <Link to="/products?category=men" className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm text-center p-3">
                <i className="bi bi-person-standing fs-1 text-primary"></i>
                <div className="card-body">
                  <h5 className="card-title">Men's Fashion</h5>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to="/products?category=women" className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm text-center p-3">
                <i className="bi bi-person-standing-dress fs-1 text-danger"></i>
                <div className="card-body">
                  <h5 className="card-title">Women's Fashion</h5>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to="/products?category=kids" className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm text-center p-3">
                <i className="bi bi-balloon-heart fs-1 text-warning"></i>
                <div className="card-body">
                  <h5 className="card-title">Kids' Corner</h5>
                </div>
              </div>
            </Link>
          </div>
          <div className="col-md-3">
            <Link to="/products?category=home" className="text-decoration-none text-dark">
              <div className="card h-100 shadow-sm text-center p-3">
                <i className="bi bi-house-heart fs-1 text-success"></i>
                <div className="card-body">
                  <h5 className="card-title">Home & Living</h5>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;