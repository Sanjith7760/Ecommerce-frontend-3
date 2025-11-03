// src/components/product/CategoryMenu.jsx

import React from 'react';
import { ListGroup } from 'react-bootstrap';

const CategoryMenu = ({ categories, activeCategoryId, onCategoryClick, onShowAllClick }) => {
  return (
    <>
      <h5 className="mb-3">Categories</h5>
      <ListGroup>
        <ListGroup.Item
          action
          onClick={onShowAllClick}
          active={!activeCategoryId}
          className="fw-bold"
        >
          All Products
        </ListGroup.Item>
        {categories.map((category) => (
          <ListGroup.Item
            key={category.id}
            action
            onClick={() => onCategoryClick(category.id)}
            active={Number(activeCategoryId) === category.id}
          >
            {category.name}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </>
  );
};

export default CategoryMenu;