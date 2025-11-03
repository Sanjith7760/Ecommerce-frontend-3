// src/pages/ProductListingPage.jsx

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Pagination } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { getAllProducts, getActiveCategories, getProductsByCategoryName, searchProducts } from '../services/productService';
import AppSpinner from '../components/common/AppSpinner';
import ErrorAlert from '../components/common/ErrorAlert';
import CategoryMenu from '../components/product/CategoryMenu';
import ProductList from '../components/product/ProductList';

const ProductListingPage = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pageData, setPageData] = useState({
    currentPage: 0,
    totalPages: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [title, setTitle] = useState('Products');

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategoryName, setActiveCategoryName] = useState(null); // Changed to name

  // --- THIS IS THE CORRECTED USEEFFECT ---
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // 1. Always fetch categories for the sidebar
        const categoriesResponse = await getActiveCategories();
        setCategories(categoriesResponse.data);

        // 2. Read parameters from the URL
        const page = parseInt(searchParams.get('page') || '0', 10);
        const keyword = searchParams.get('search');
        const categoryName = searchParams.get('category'); // This will be "men", "women", etc.
        
        setActiveCategoryName(categoryName); // Store the name for the UI

        let productResponse;
        if (keyword) {
          // --- SEARCH LOGIC ---
          setTitle(`Search results for "${keyword}"`);
          productResponse = await searchProducts(keyword, page);
        } else if (categoryName) {
          // --- CATEGORY LOGIC (FIXED) ---
          const cat = categoriesResponse.data.find(c => c.name.toLowerCase() === categoryName.toLowerCase());
          setTitle(cat ? cat.name : 'Products');
          productResponse = await getProductsByCategoryName(categoryName, page);
        } else {
          // --- DEFAULT (ALL PRODUCTS) LOGIC ---
          setTitle('All Products');
          productResponse = await getAllProducts(page);
        }

        // 3. Set the state
        const { products, totalPages, currentPage } = productResponse.data;
        setProducts(products);
        setPageData({ totalPages, currentPage });

      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load products.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchParams]); // This correctly re-runs whenever the URL changes
  
  // --- END OF CORRECTION ---

  const handlePageChange = (pageNumber) => {
    // pageNumber is 1-based, backend is 0-based
    setSearchParams(params => {
      params.set('page', pageNumber - 1);
      return params;
    });
  };

  const handleCategoryClick = (categoryName) => { // Changed to pass name
    setSearchParams({ category: categoryName, page: 0 });
  };
  
  const handleShowAll = () => {
     setSearchParams({ page: 0 });
  };

  // Create Pagination items
  let paginationItems = [];
  if (pageData.totalPages > 1) {
    for (let number = 1; number <= pageData.totalPages; number++) {
      paginationItems.push(
        <Pagination.Item
          key={number}
          active={number === pageData.currentPage + 1}
          onClick={() => handlePageChange(number)}
        >
          {number}
        </Pagination.Item>
      );
    }
  }

  if (isLoading) {
    return <AppSpinner />;
  }

  return (
    <Container fluid className="my-4">
      <Row>
        {/* 1. Category Sidebar */}
        <Col md={3} lg={2}>
          <CategoryMenu
            categories={categories}
            activeCategoryId={activeCategoryName} // Pass the name
            onCategoryClick={(name) => handleCategoryClick(name)} // Pass the name
            onShowAllClick={handleShowAll}
          />
        </Col>

        {/* 2. Product Grid */}
        <Col md={9} lg={10}>
          <h3 className="mb-4">{title}</h3>
          {error && <ErrorAlert message={error} />}
          
          {products.length > 0 ? (
            <>
              <ProductList products={products} />

              {/* Pagination */}
              {pageData.totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  <Pagination>{paginationItems}</Pagination>
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-muted">No products found.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ProductListingPage;