// src/components/product/SearchBar.jsx

import React, { useState } from 'react';
import { Form, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
  const [keyword, setKeyword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      // Navigate to the product listing page with the search query
      navigate(`/products?search=${keyword}`);
      setKeyword('');
    }
  };

  return (
    <Form className="d-flex mx-auto" style={{ maxWidth: '400px' }} onSubmit={handleSubmit}>
      <Form.Control
        type="search"
        placeholder="Search for products, brands and more"
        className="me-2 bg-light border-0"
        aria-label="Search"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <Button type="submit" variant="outline-primary">
        <i className="bi bi-search"></i>
      </Button>
    </Form>
  );
};

export default SearchBar;