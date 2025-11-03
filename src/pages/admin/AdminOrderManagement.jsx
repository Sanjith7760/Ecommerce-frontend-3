// src/pages/admin/AdminOrderManagement.jsx

import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Form, Button } from 'react-bootstrap';
import { getAllOrders, updateOrderStatus } from '../../services/orderService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import toast from 'react-hot-toast';

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN');
};

const AdminOrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const orderStatuses = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"];

  const fetchOrders = async () => {
    try {
      setIsLoading(true);
      const response = await getAllOrders(currentPage);
      const { orders, ...pageInfo } = response.data;
      setOrders(orders);
      setPageData(pageInfo);
    } catch (err) {
      setError('Failed to load orders.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      const response = await updateOrderStatus(orderId, newStatus);
      setOrders(orders.map(o => o.id === orderId ? response.data : o));
      toast.success(`Order ${orderId} status updated to ${newStatus}`);
    } catch (err) {
      toast.error('Failed to update order status.');
    }
  };
  
  const getStatusBadge = (status) => {
    switch (status) {
      case 'PENDING': return 'warning';
      case 'CONFIRMED': return 'info';
      case 'SHIPPED': return 'primary';
      case 'DELIVERED': return 'success';
      case 'CANCELLED': return 'danger';
      default: return 'secondary';
    }
  };

  if (isLoading && !pageData) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">Order Management</h2>
      <Card className="shadow-sm border-0">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-light">
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td className="fw-bold">{order.orderNumber}</td>
                  <td>{order.customerName}</td>
                  <td>{formatDate(order.orderDate)}</td>
                  <td>{formatCurrency(order.finalAmount)}</td>
                  <td>
                    <Badge bg={getStatusBadge(order.status)}>
                      {order.status}
                    </Badge>
                  </td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    >
                      {orderStatuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </Form.Select>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* Pagination */}
          {/* (Add Pagination component here) */}
        </Card.Body>
      </Card>
    </>
  );
};

export default AdminOrderManagement;