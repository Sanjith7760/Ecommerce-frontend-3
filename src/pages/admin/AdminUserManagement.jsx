// src/pages/admin/AdminUserManagement.jsx

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Badge, Pagination } from 'react-bootstrap';
import { getAllUsers } from '../../services/adminService';
import { toggleUserStatus } from '../../services/userService';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import toast from 'react-hot-toast';

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN');
};

const AdminUserManagement = () => {
  const [users, setUsers] = useState([]);
  const [pageData, setPageData] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setIsLoading(true);
      const response = await getAllUsers(currentPage);
      const { users, ...pageInfo } = response.data;
      setUsers(users);
      setPageData(pageInfo);
    } catch (err) {
      setError('Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentPage]);

  const handleToggleStatus = async (userId) => {
    try {
      const updatedUser = await toggleUserStatus(userId);
      setUsers(users.map(u => u.id === userId ? updatedUser.data : u));
      toast.success(`User status updated for ${updatedUser.data.email}`);
    } catch (err) {
      toast.error('Failed to update user status.');
    }
  };

  if (isLoading && !pageData) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <>
      <h2 className="mb-4">User Management</h2>
      <Card className="shadow-sm border-0">
        <Card.Body>
          <Table responsive hover>
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined On</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td><Badge bg="info">{user.role}</Badge></td>
                  <td>
                    <Badge bg={user.enabled ? 'success' : 'danger'}>
                      {user.enabled ? 'Active' : 'Disabled'}
                    </Badge>
                  </td>
                  <td>{formatDate(user.createdAt)}</td>
                  <td>
                    <Button
                      variant={user.enabled ? 'outline-danger' : 'outline-success'}
                      size="sm"
                      onClick={() => handleToggleStatus(user.id)}
                    >
                      {user.enabled ? 'Disable' : 'Enable'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          {/* Pagination (if needed) */}
          {/* (Add Pagination component here if pageData.totalPages > 1) */}

        </Card.Body>
      </Card>
    </>
  );
};

export default AdminUserManagement;