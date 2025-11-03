// src/components/layout/NotificationDropdown.jsx

import React from 'react';
import { NavDropdown } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../context/NotificationContext';
import AppSpinner from '../common/AppSpinner';

// Helper to format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  // Show time ago format
  const date = new Date(dateString);
  const diff = Math.floor((new Date() - date) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString('en-IN');
};

const NotificationDropdown = () => {
  const { notifications, isLoading } = useNotifications();

  // Helper to get icon based on notification type/subject
  const getIcon = (notification) => {
    const subject = notification.subject.toLowerCase();
    if (subject.includes('order')) return 'bi-box-seam text-primary';
    if (subject.includes('payment')) return 'bi-credit-card text-success';
    if (subject.includes('welcome')) return 'bi-person-check text-info';
    return 'bi-info-circle text-secondary';
  };

  return (
    <div style={{ width: '350px', maxHeight: '400px', overflowY: 'auto' }}>
      <NavDropdown.Header className="d-flex justify-content-between align-items-center">
        <span>Notifications</span>
        <Link to="/notifications" className="small">View All</Link>
      </NavDropdown.Header>
      
      <NavDropdown.Divider />
      
      {isLoading && <AppSpinner />}
      
      {!isLoading && notifications.length === 0 && (
        <div className="text-center p-3 text-muted">
          <i className="bi bi-bell-slash fs-1"></i>
          <p>No notifications yet.</p>
        </div>
      )}

      {!isLoading && notifications.map((notif) => (
        <NavDropdown.Item 
          key={notif.id} 
          as={Link} 
          // Link to the order if it's an order notification
          to={notif.referenceId && notif.subject.includes('Order') ? `/account/order/${notif.referenceId}` : '#'}
          className="p-3"
        >
          <div className="d-flex">
            <div className="fs-4 me-3">
              <i className={`bi ${getIcon(notif)}`}></i>
            </div>
            <div className="flex-grow-1">
              <p className="mb-0 fw-bold">{notif.subject}</p>
              <p className="mb-1 small text-wrap">{notif.message}</p>
              <small className="text-muted">{formatDate(notif.createdAt)}</small>
            </div>
          </div>
        </NavDropdown.Item>
      ))}
    </div>
  );
};

export default NotificationDropdown;