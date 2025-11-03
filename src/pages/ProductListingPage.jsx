// src/pages/ProductListingPage.jsx

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Pagination } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import { getAllProducts, getActiveCategories, getProductsByCategory, searchProducts } from '../services/productService';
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
  const [title, setTitle] = useState('All Products');

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategoryId, setActiveCategoryId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        setError(null);
        
        // 1. Fetch categories for sidebar
        const categoriesResponse = await getActiveCategories();
        setCategories(categoriesResponse.data);

        // 2. Get query parameters
        const page = parseInt(searchParams.get('page') || '0', 10);
        const keyword = searchParams.get('search');
        const categoryName = searchParams.get('category');
        
        let productResponse;
        
        if (keyword) {
          // SEARCH MODE
          setTitle(`Search results for "${keyword}"`);
          setActiveCategoryId(null);
          productResponse = await searchProducts(keyword, page);
        } else if (categoryName) {
          // CATEGORY MODE - Find category by name and use its ID
          const foundCategory = categoriesResponse.data.find(
            c => c.name.toLowerCase() === categoryName.toLowerCase()
          );
          
          if (foundCategory) {
            setTitle(foundCategory.name);
            setActiveCategoryId(foundCategory.id);
            productResponse = await getProductsByCategory(foundCategory.id, page);
          } else {
            setTitle('All Products');
            setActiveCategoryId(null);
            productResponse = await getAllProducts(page);
          }
        } else {
          // ALL PRODUCTS MODE
          setTitle('All Products');
          setActiveCategoryId(null);
          productResponse = await getAllProducts(page);
        }

        // 3. Set products and pagination data
        const { products, totalPages, currentPage } = productResponse.data;
        setProducts(products);
        setPageData({ totalPages, currentPage });

      } catch (err) {
        console.error('Error fetching products:', err);
        setError(err.response?.data?.message || 'Failed to load products.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [searchParams]);

  const handlePageChange = (pageNumber) => {
    setSearchParams(params => {
      params.set('page', pageNumber - 1);
      return params;
    });
  };

  const handleCategoryClick = (categoryId) => {
    const category = categories.find(c => c.id === categoryId);
    if (category) {
      setSearchParams({ category: category.name.toLowerCase(), page: 0 });
    }
  };
  
  const handleShowAll = () => {
    setSearchParams({ page: 0 });
  };

  // Create pagination items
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
    <Container fluid className="my-4 px-4">
      <Row>
        {/* Category Sidebar */}
        <Col md={3} lg={2} className="mb-4">
          <CategoryMenu
            categories={categories}
            activeCategoryId={activeCategoryId}
            onCategoryClick={handleCategoryClick}
            onShowAllClick={handleShowAll}
          />
        </Col>

        {/* Product Grid */}
        <Col md={9} lg={10}>
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold">{title}</h3>
            <span className="text-muted">
              {products.length > 0 ? `${products.length} Products` : 'No Products'}
            </span>
          </div>
          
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
            <div className="text-center py-5">
              <i className="bi bi-inbox fs-1 text-muted"></i>
              <p className="text-muted mt-3 fs-5">No products found.</p>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ProductListingPage;