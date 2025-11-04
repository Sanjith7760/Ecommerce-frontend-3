// src/components/product/CategoryMenu.jsx

import React from 'react';
import { Card } from 'react-bootstrap';

const CategoryMenu = ({ categories, activeCategoryId, onCategoryClick, onShowAllClick }) => {
  const categoryIcons = {
    'Men': 'bi-person-standing',
    'Women': 'bi-person-standing-dress',
    'Kids': 'bi-balloon-heart',
    'Home': 'bi-house-heart',
    'Electronics': 'bi-laptop',
    'Sports': 'bi-trophy',
    'Beauty': 'bi-stars',
    'Books': 'bi-book'
  };

  const categoryColors = {
    'Men': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'Women': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'Kids': 'linear-gradient(135deg, #ffd89b 0%, #19547b 100%)',
    'Home': 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)',
    'Electronics': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'Sports': 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'Beauty': 'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
    'Books': 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
  };

  const getIcon = (categoryName) => {
    for (const key in categoryIcons) {
      if (categoryName.toLowerCase().includes(key.toLowerCase())) {
        return categoryIcons[key];
      }
    }
    return 'bi-tag-fill';
  };

  const getColor = (categoryName) => {
    for (const key in categoryColors) {
      if (categoryName.toLowerCase().includes(key.toLowerCase())) {
        return categoryColors[key];
      }
    }
    return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
  };

  return (
    <Card 
      className="border-0 shadow-sm sticky-top"
      style={{ 
        top: '100px',
        borderRadius: '20px',
        overflow: 'hidden'
      }}
    >
      <Card.Header 
        className="bg-white border-0 py-4"
        style={{
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
        }}
      >
        <h5 className="mb-0 fw-bold d-flex align-items-center">
          <div 
            className="rounded-circle d-flex align-items-center justify-content-center me-3"
            style={{
              width: '40px',
              height: '40px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white'
            }}
          >
            <i className="bi bi-grid-fill"></i>
          </div>
          Categories
        </h5>
      </Card.Header>
      
      <Card.Body className="p-0">
        {/* All Products */}
        <div
          onClick={onShowAllClick}
          className="category-item d-flex align-items-center p-3 position-relative"
          style={{
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            background: !activeCategoryId ? 'linear-gradient(to right, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))' : 'transparent',
            borderLeft: !activeCategoryId ? '4px solid #667eea' : '4px solid transparent'
          }}
        >
          <div 
            className="rounded-circle d-flex align-items-center justify-content-center me-3"
            style={{
              width: '45px',
              height: '45px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
              transition: 'all 0.3s ease'
            }}
          >
            <i className="bi bi-layout-text-window-reverse fs-5"></i>
          </div>
          <div className="flex-grow-1">
            <div className="fw-bold" style={{ fontSize: '15px', color: '#1f2937' }}>
              All Products
            </div>
            <small className="text-muted" style={{ fontSize: '11px' }}>
              Browse everything
            </small>
          </div>
          {!activeCategoryId && (
            <i className="bi bi-check-circle-fill" style={{ color: '#667eea', fontSize: '18px' }}></i>
          )}
        </div>

        <div className="px-3 py-2">
          <div style={{ height: '1px', background: 'linear-gradient(to right, transparent, #e5e7eb, transparent)' }}></div>
        </div>

        {/* Category List */}
        {categories.map((category, index) => (
          <div
            key={category.id}
            onClick={() => onCategoryClick(category.id)}
            className="category-item d-flex align-items-center p-3 position-relative"
            style={{
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              background: Number(activeCategoryId) === category.id ? 'linear-gradient(to right, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))' : 'transparent',
              borderLeft: Number(activeCategoryId) === category.id ? '4px solid #667eea' : '4px solid transparent',
              animation: `fadeInLeft 0.5s ease-out ${index * 0.1}s both`
            }}
          >
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center me-3"
              style={{
                width: '45px',
                height: '45px',
                background: getColor(category.name),
                color: 'white',
                boxShadow: `0 4px 12px ${getColor(category.name).match(/#[0-9a-f]{6}/i)?.[0] || 'rgba(102, 126, 234, 0.3)'}33`,
                transition: 'all 0.3s ease'
              }}
            >
              <i className={`bi ${getIcon(category.name)} fs-5`}></i>
            </div>
            <div className="flex-grow-1">
              <div className="fw-bold" style={{ fontSize: '15px', color: '#1f2937' }}>
                {category.name}
              </div>
              <small className="text-muted" style={{ fontSize: '11px' }}>
                Explore collection
              </small>
            </div>
            {Number(activeCategoryId) === category.id && (
              <i className="bi bi-check-circle-fill" style={{ color: '#667eea', fontSize: '18px' }}></i>
            )}
          </div>
        ))}
      </Card.Body>

      <style>{`
        .category-item:hover {
          background: linear-gradient(to right, rgba(102, 126, 234, 0.08), rgba(118, 75, 162, 0.08)) !important;
          padding-left: 20px !important;
          border-left: 4px solid #667eea !important;
        }

        .category-item:hover .rounded-circle {
          transform: scale(1.15) rotate(5deg);
          box-shadow: 0 8px 20px rgba(102, 126, 234, 0.5) !important;
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </Card>
  );
};

export default CategoryMenu;