// src/pages/admin/AdminProductManagement.jsx

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Image } from 'react-bootstrap';
import { getAllProducts, deleteProduct } from '../../services/productService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import toast from 'react-hot-toast';

const AdminProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const response = await getAllProducts(currentPage);
      const { products, ...pageInfo } = response.data;
      setProducts(products);
      setPageData(pageInfo);
    } catch (err) {
      setError('Failed to load products.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage]);
  
  const handleDelete = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId);
        toast.success('Product deleted successfully.');
        fetchProducts(); // Refresh the list
      } catch (err) {
        toast.error('Failed to delete product.');
      }
    }
  };

  if (isLoading && !pageData) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">Product Management</h2>
      <Button variant="primary" className="mb-3">
        <i className="bi bi-plus-circle-fill me-2"></i>Add New Product
      </Button>
      <Card className="shadow-sm border-0">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-light">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map(product => (
                <tr key={product.id}>
                  <td>
                    <Image src={product.imageUrl} thumbnail style={{ width: '60px' }} />
                  </td>
                  <td className="fw-bold">{product.name}</td>
                  <td>{product.categoryName}</td>
                  <td>{formatCurrency(product.price)}</td>
                  <td>{product.stockQuantity}</td>
                  <td>
                    <Button variant="outline-primary" size="sm" className="me-2">
                      <i className="bi bi-pencil-fill"></i>
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDelete(product.id)}
                    >
                      <i className="bi bi-trash-fill"></i>
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  );
};
// Add this helper function
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

export default AdminProductManagement;