// src/pages/admin/AdminDashboardPage.jsx

import React, { useState, useEffect } from 'react';
import { Row, Col, Card, Table, ListGroup, Button, Badge } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getAdminDashboardStats } from '../../services/adminService';
import { getAllOrders } from '../../services/orderService';
import { getLowStockItems } from '../../services/inventoryService';
import StatCard from '../../components/ui/StatCard';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

// Helpers
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN');
};

const AdminDashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        // Fetch all data in parallel
        const [statsRes, ordersRes, inventoryRes] = await Promise.all([
          getAdminDashboardStats(),
          getAllOrders(0, 5), // Get page 0, with 5 items
          getLowStockItems()
        ]);
        
        setStats(statsRes.data);
        setRecentOrders(ordersRes.data.orders);
        setLowStockItems(inventoryRes.data);

      } catch (err) {
        setError('Failed to load dashboard statistics.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!stats) return <p>No statistics available.</p>;

  return (
    <>
      <h2 className="mb-4">Admin Dashboard</h2>
      
      {/* 1. Stat Card Grid */}
      <Row className="g-4 mb-4">
        <Col md={6} lg={4}>
          <StatCard
            title="Total Revenue"
            value={formatCurrency(stats.totalRevenue || 0)}
            icon="bi-currency-rupee"
            colorClass="text-success"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Total Orders"
            value={stats.totalOrders || 0}
            icon="bi-box-seam"
            colorClass="text-secondary"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Total Users"
            value={stats.totalUsers || 0}
            icon="bi-people-fill"
            colorClass="text-primary"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Pending Orders"
            value={stats.pendingOrders || 0}
            icon="bi-clock-history"
            colorClass="text-warning"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Total Products"
            value={stats.totalProducts || 0}
            icon="bi-boxes"
            colorClass="text-primary"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Low Stock Products"
            value={stats.lowStockProducts || 0}
            icon="bi-exclamation-triangle-fill"
            colorClass="text-danger"
          />
        </Col>
      </Row>

      {/* 2. Data Tables */}
      <Row className="g-4">
        {/* Recent Orders Table */}
        <Col lg={8}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Header as="h5" className="bg-white d-flex justify-content-between align-items-center">
              Recent Orders
              <Button as={Link} to="/admin/orders" variant="outline-primary" size="sm">
                View All
              </Button>
            </Card.Header>
            <Card.Body>
              <Table responsive hover>
                <thead className="table-light">
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Date</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map(order => (
                    <tr key={order.id}>
                      <td className="fw-bold">{order.orderNumber}</td>
                      <td>{order.customerName}</td>
                      <td>{formatDate(order.orderDate)}</td>
                      <td>{formatCurrency(order.finalAmount)}</td>
                      <td><Badge bg="warning" text="dark">{order.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </Card.Body>
          </Card>
        </Col>

        {/* Low Stock Items List */}
        <Col lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Header as="h5" className="bg-white d-flex justify-content-between align-items-center">
              Low Stock Items
              <Button as={Link} to="/admin/inventory" variant="outline-primary" size="sm">
                View All
              </Button>
            </Card.Header>
            <ListGroup variant="flush">
              {lowStockItems.slice(0, 5).map(item => ( // Show top 5
                <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
                  <div>
                    <div className="fw-bold">{item.productName}</div>
                    <small className="text-muted">SKU: {item.sku}</small>
                  </div>
                  <Badge bg="danger" pill>
                    Only {item.availableQuantity} left
                  </Badge>
                </ListGroup.Item>
              ))}
            </ListGroup>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default AdminDashboardPage;