// src/pages/admin/AdminInventoryManagement.jsx

import React, { useState, useEffect } from 'react';
import { Card, Table, Badge } from 'react-bootstrap';
import { getLowStockItems, getInventorySummary } from '../../services/inventoryService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import StatCard from '../../components/ui/StatCard';
import { Row, Col } from 'react-bootstrap';

const AdminInventoryManagement = () => {
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        setIsLoading(true);
        const response = await getInventorySummary();
        setSummary(response.data); // Your InventorySummaryDto
      } catch (err) {
        setError('Failed to load inventory status.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchSummary();
  }, []);

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!summary) return <p>No inventory summary available.</p>;

  return (
    <>
      <h2 className="mb-4">Inventory Management</h2>
      
      {/* Summary Stats */}
      <Row className="g-4 mb-4">
        <Col md={3}>
          <StatCard title="Total Products" value={summary.totalProducts || 0} icon="bi-boxes" />
        </Col>
        <Col md={3}>
          <StatCard title="In Stock" value={summary.inStockCount || 0} icon="bi-check-circle-fill" colorClass="text-success" />
        </Col>
        <Col md={3}>
          <StatCard title="Low Stock" value={summary.lowStockCount || 0} icon="bi-exclamation-triangle-fill" colorClass="text-warning" />
        </Col>
        <Col md={3}>
          <StatCard title="Out of Stock" value={summary.outOfStockCount || 0} icon="bi-x-circle-fill" colorClass="text-danger" />
        </Col>
      </Row>

      {/* Low Stock Items Table */}
      <h4 className="mb-3">Low Stock Items</h4>
      <Card className="shadow-sm border-0">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-light">
              <tr>
                <th>Product ID</th>
                <th>Product Name</th>
                <th>SKU</th>
                <th>Available Qty</th>
                <th>Min Stock Level</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {summary.lowStockItems.map(item => (
                <tr key={item.id}>
                  <td>{item.productId}</td>
                  <td className="fw-bold">{item.productName}</td>
                  <td>{item.sku}</td>
                  <td>{item.availableQuantity}</td>
                  <td>{item.minStockLevel}</td>
                  <td>
                    <Badge bg="warning" text="dark">Low Stock</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
      
      {/* (You could add another table here for Out of Stock items) */}
    </>
  );
};

export default AdminInventoryManagement;