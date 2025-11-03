// src/pages/account/OrderHistoryPage.jsx

import React, { useState, useEffect } from 'react';
import { Card, Table, Pagination, Badge, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { getUserOrders } from '../../services/orderService';
import useAuth from '../../hooks/useAuth';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

// Helper to format currency
const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount);
};

// Helper to format date
const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const OrderHistoryPage = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (user?.id) {
        try {
          setIsLoading(true);
          const response = await getUserOrders(user.id, currentPage);
          const { orders, ...pageInfo } = response.data;
          setOrders(orders);
          setPageData(pageInfo);
        } catch (err) {
          setError('Failed to load your orders.');
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchOrders();
  }, [user, currentPage]);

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

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">My Orders</h2>
      <Card className="shadow-sm border-0">
        <Card.Body>
          {orders.length > 0 ? (
            <Table responsive hover>
              <thead className="table-light">
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td className="fw-bold">{order.orderNumber}</td>
                    <td>{formatDate(order.orderDate)}</td>
                    <td>
                      <Badge bg={getStatusBadge(order.status)}>
                        {order.status}
                      </Badge>
                    </td>
                    <td>{formatCurrency(order.finalAmount)}</td>
                    <td>
                      <Button as={Link} to={`/account/order/${order.id}`} variant="outline-primary" size="sm">
                        View Details
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="text-center text-muted">You haven't placed any orders yet.</p>
          )}
        </Card.Body>
      </Card>
      
      {/* Pagination (if needed) */}
      {/* (Add Pagination component here if pageData.totalPages > 1) */}
    </>
  );
};

export default OrderHistoryPage;