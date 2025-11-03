// src/components/ui/HeroSection.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import WelcomeBg from '../../assets/welcome-bg.jpg'; // Ensure this image exists

const HeroSection = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-center"
      style={{
        height: 'calc(100vh - 80px)', // Full height minus the header
        backgroundImage: `url(${WelcomeBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Overlay for readability */}
      <div
        className="p-5 text-center text-white"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', borderRadius: '10px' }}
      >
        <h1 className="display-3 fw-bold">New Season Arrivals</h1>
        <p className="lead fs-4 mb-4">
          Check out all the new trends
        </p>
        <Link to="/products" className="btn btn-primary btn-lg fw-bold">
          SHOP NOW
        </Link>
      </div>
    </div>
  );
};

export default HeroSection;