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
        setError(null);
        
        // Fetch admin dashboard stats
        const statsRes = await getAdminDashboardStats();
        setStats(statsRes.data);
        
        // Fetch recent orders
        try {
          const ordersRes = await getAllOrders(0, 5);
          setRecentOrders(ordersRes.data.orders || []);
        } catch (orderErr) {
          console.error('Error fetching orders:', orderErr);
          setRecentOrders([]);
        }
        
        // Fetch low stock items
        try {
          const inventoryRes = await getLowStockItems();
          setLowStockItems(inventoryRes.data || []);
        } catch (invErr) {
          console.error('Error fetching inventory:', invErr);
          setLowStockItems([]);
        }

      } catch (err) {
        console.error('Dashboard error:', err);
        setError('Failed to load dashboard. Please check your connection.');
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchDashboardData();
  }, []);

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!stats) return <div className="alert alert-warning">No statistics available.</div>;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">Admin Dashboard</h2>
        <span className="text-muted">Welcome to Wi-Shop Admin Portal</span>
      </div>
      
      {/* Stat Cards */}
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
            colorClass="text-info"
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
            colorClass="text-secondary"
          />
        </Col>
        <Col md={6} lg={4}>
          <StatCard
            title="Low Stock Alerts"
            value={stats.lowStockProducts || 0}
            icon="bi-exclamation-triangle-fill"
            colorClass="text-danger"
          />
        </Col>
      </Row>

      {/* Data Tables */}
      <Row className="g-4">
        {/* Recent Orders */}
        <Col lg={8}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Header as="h5" className="bg-white d-flex justify-content-between align-items-center py-3">
              <span><i className="bi bi-box-seam me-2"></i>Recent Orders</span>
              <Button as={Link} to="/admin/orders" variant="outline-primary" size="sm">
                View All <i className="bi bi-arrow-right ms-1"></i>
              </Button>
            </Card.Header>
            <Card.Body>
              {recentOrders.length > 0 ? (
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
                        <td>
                          <Badge bg="warning" text="dark">{order.status}</Badge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              ) : (
                <div className="text-center text-muted py-4">
                  <i className="bi bi-inbox fs-1"></i>
                  <p className="mt-2">No recent orders</p>
                </div>
              )}
            </Card.Body>
          </Card>
        </Col>

        {/* Low Stock Items */}
        <Col lg={4}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Header as="h5" className="bg-white d-flex justify-content-between align-items-center py-3">
              <span><i className="bi bi-exclamation-triangle-fill me-2 text-danger"></i>Low Stock</span>
              <Button as={Link} to="/admin/inventory" variant="outline-primary" size="sm">
                View All <i className="bi bi-arrow-right ms-1"></i>
              </Button>
            </Card.Header>
            {lowStockItems.length > 0 ? (
              <ListGroup variant="flush">
                {lowStockItems.slice(0, 5).map(item => (
                  <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
                    <div>
                      <div className="fw-bold small">{item.productName}</div>
                      <small className="text-muted">SKU: {item.sku}</small>
                    </div>
                    <Badge bg="danger" pill>
                      {item.availableQuantity}
                    </Badge>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            ) : (
              <Card.Body className="text-center text-muted">
                <i className="bi bi-check-circle fs-1 text-success"></i>
                <p className="mt-2">All items in stock!</p>
              </Card.Body>
            )}
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default AdminDashboardPage;