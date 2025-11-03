// src/components/ui/HeroSection.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';

const HeroSection = () => {
  // Use high-quality free images from Unsplash
  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1920&q=80',
      title: 'New Season Arrivals',
      subtitle: 'Discover the latest trends in fashion',
      cta: 'Shop Now'
    },
    {
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&q=80',
      title: 'Summer Collection 2025',
      subtitle: 'Beat the heat with our cool styles',
      cta: 'Explore Collection'
    },
    {
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1920&q=80',
      title: 'Exclusive Offers',
      subtitle: 'Up to 70% off on selected items',
      cta: 'Shop Deals'
    },
    {
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80',
      title: 'Kids Fashion',
      subtitle: 'Adorable styles for little ones',
      cta: 'Browse Kids'
    },
    {
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea9c7dd4?w=1920&q=80',
      title: 'Home & Living',
      subtitle: 'Transform your space with style',
      cta: 'Shop Home'
    }
  ];

  return (
    <Carousel fade interval={3000} pause="hover" className="hero-carousel">
      {slides.map((slide, index) => (
        <Carousel.Item key={index}>
          <div
            className="d-flex align-items-center justify-content-center"
            style={{
              height: '75vh',
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="text-center text-white px-4" style={{ maxWidth: '800px' }}>
              <h1 
                className="display-2 fw-bold mb-3" 
                style={{ 
                  textShadow: '2px 2px 8px rgba(0,0,0,0.5)',
                  animation: 'fadeInUp 1s ease-out'
                }}
              >
                {slide.title}
              </h1>
              <p 
                className="lead fs-3 mb-4" 
                style={{ 
                  textShadow: '1px 1px 4px rgba(0,0,0,0.5)',
                  animation: 'fadeInUp 1s ease-out 0.2s',
                  animationFillMode: 'both'
                }}
              >
                {slide.subtitle}
              </p>
              <Link 
                to="/products" 
                className="btn btn-light btn-lg px-5 py-3 fw-bold rounded-pill"
                style={{ 
                  fontSize: '18px',
                  letterSpacing: '1px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  animation: 'fadeInUp 1s ease-out 0.4s',
                  animationFillMode: 'both'
                }}
              >
                {slide.cta} <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
};

export default HeroSection;