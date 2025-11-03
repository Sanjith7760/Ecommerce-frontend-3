// src/pages/HomePage.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/ui/HeroSection';

const HomePage = () => {
  const categories = [
    {
      name: "Men's Fashion",
      link: "/products?category=men",
      icon: "bi-person-standing",
      color: "#667eea",
      bgGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
    },
    {
      name: "Women's Fashion",
      link: "/products?category=women",
      icon: "bi-person-standing-dress",
      color: "#f093fb",
      bgGradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)"
    },
    {
      name: "Kids' Corner",
      link: "/products?category=kids",
      icon: "bi-balloon-heart",
      color: "#ffd89b",
      bgGradient: "linear-gradient(135deg, #ffd89b 0%, #19547b 100%)"
    },
    {
      name: "Home & Living",
      link: "/products?category=home",
      icon: "bi-house-heart",
      color: "#a1c4fd",
      bgGradient: "linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)"
    }
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Shop By Category Section */}
      <div className="container my-5 py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-5 mb-3">Shop By Category</h2>
          <p className="text-muted lead">Discover our curated collections</p>
        </div>
        
        <div className="row g-4">
          {categories.map((category, index) => (
            <div key={index} className="col-md-6 col-lg-3">
              <Link to={category.link} className="text-decoration-none">
                <div 
                  className="card h-100 shadow-sm border-0 text-center p-4"
                  style={{
                    background: category.bgGradient,
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '';
                  }}
                >
                  <i 
                    className={`bi ${category.icon} fs-1 text-white mb-3`}
                    style={{ fontSize: '4rem' }}
                  ></i>
                  <h5 className="card-title text-white fw-bold mb-0">
                    {category.name}
                  </h5>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-3 text-center">
              <i className="bi bi-truck fs-1 text-primary mb-3"></i>
              <h5 className="fw-bold">Free Shipping</h5>
              <p className="text-muted small">On orders above ₹999</p>
            </div>
            <div className="col-md-3 text-center">
              <i className="bi bi-shield-check fs-1 text-success mb-3"></i>
              <h5 className="fw-bold">Secure Payment</h5>
              <p className="text-muted small">100% secure transactions</p>
            </div>
            <div className="col-md-3 text-center">
              <i className="bi bi-arrow-repeat fs-1 text-info mb-3"></i>
              <h5 className="fw-bold">Easy Returns</h5>
              <p className="text-muted small">30 days return policy</p>
            </div>
            <div className="col-md-3 text-center">
              <i className="bi bi-headset fs-1 text-warning mb-3"></i>
              <h5 className="fw-bold">24/7 Support</h5>
              <p className="text-muted small">Dedicated customer service</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;