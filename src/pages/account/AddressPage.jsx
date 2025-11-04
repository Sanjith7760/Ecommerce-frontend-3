// src/pages/account/AddressPage.jsx

import React, { useState, useEffect } from 'react';
import { Card, Button, Form as BsForm, Row, Col, Badge, Modal } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { addressSchema } from '../../validation/authSchemas';
import useAuth from '../../hooks/useAuth';
import { getUserById, updateUserProfile } from '../../services/userService';
import FormInput from '../../components/common/FormInput';
import AppSpinner from '../../components/common/AppSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';
import toast from 'react-hot-toast';

const AddressPage = () => {
  const { user } = useAuth();
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addressSchema),
  });

  const fetchUser = async () => {
    setIsLoading(true);
    try {
      const response = await getUserById(user.id);
      setUserData(response.data);
    } catch (err) {
      setError('Failed to load user data.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchUser();
    }
  }, [user]);

  const saveProfileWithUpdatedAddresses = async (newAddressList) => {
    setIsSubmitting(true);
    try {
      const profileDto = {
        id: userData.id,
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        addresses: newAddressList,
      };
      
      await updateUserProfile(user.id, profileDto);
      toast.success('Address saved successfully!', {
        icon: '✅',
        style: {
          borderRadius: '10px',
          background: '#10b981',
          color: '#fff',
        },
      });
      await fetchUser();
      reset();
      setShowAddModal(false);
      setEditingAddress(null);
    } catch (err) {
      toast.error('Failed to save address.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onAddressSubmit = (data) => {
    let newAddressList;
    if (editingAddress) {
      newAddressList = userData.addresses.map(addr => 
        addr.id === editingAddress.id ? { ...addr, ...data } : addr
      );
    } else {
      newAddressList = [...userData.addresses, data];
    }
    saveProfileWithUpdatedAddresses(newAddressList);
  };

  const handleDelete = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      const newAddressList = userData.addresses.filter((addr) => addr.id !== addressId);
      saveProfileWithUpdatedAddresses(newAddressList);
    }
  };

  const handleEdit = (address) => {
    setEditingAddress(address);
    reset(address);
    setShowAddModal(true);
  };

  const handleAddNew = () => {
    setEditingAddress(null);
    reset({
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      isDefault: false
    });
    setShowAddModal(true);
  };

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!userData) return <p>Could not load user data.</p>;

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold mb-2">
            <i className="bi bi-geo-alt-fill me-2" style={{ color: '#667eea' }}></i>
            Manage Addresses
          </h2>
          <p className="text-muted mb-0">
            {userData.addresses.length} {userData.addresses.length === 1 ? 'Address' : 'Addresses'} saved
          </p>
        </div>
        <Button
          onClick={handleAddNew}
          className="px-4 py-2 fw-bold"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '12px',
            transition: 'all 0.3s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Add New Address
        </Button>
      </div>

      {userData.addresses.length > 0 ? (
        <Row className="g-4">
          {userData.addresses.map((address, index) => (
            <Col lg={6} key={address.id}>
              <Card 
                className="h-100 border-0 shadow-sm position-relative overflow-hidden"
                style={{
                  borderRadius: '15px',
                  animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)';
                  e.currentTarget.style.boxShadow = '0 15px 40px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '';
                }}
              >
                {address.isDefault && (
                  <div 
                    className="position-absolute top-0 end-0"
                    style={{ zIndex: 1 }}
                  >
                    <Badge 
                      className="m-3 px-3 py-2"
                      style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        borderRadius: '8px',
                        fontSize: '11px',
                        fontWeight: '600',
                        boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)'
                      }}
                    >
                      <i className="bi bi-star-fill me-1"></i>
                      Default
                    </Badge>
                  </div>
                )}

                <Card.Body className="p-4">
                  <div className="d-flex align-items-center mb-3">
                    <div 
                      className="rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{
                        width: '50px',
                        height: '50px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        color: 'white'
                      }}
                    >
                      <i className="bi bi-house-door-fill fs-5"></i>
                    </div>
                    <div>
                      <h5 className="mb-0 fw-bold">
                        {address.isDefault ? 'Home Address' : 'Address'}
                      </h5>
                      <small className="text-muted">Delivery Address</small>
                    </div>
                  </div>

                  <div className="mb-3">
                    <div className="d-flex align-items-start mb-2">
                      <i className="bi bi-geo-alt-fill me-2 mt-1" style={{ color: '#667eea' }}></i>
                      <div className="flex-grow-1">
                        <p className="mb-1 fw-semibold" style={{ fontSize: '14px' }}>
                          {address.street}
                        </p>
                        <p className="mb-0 text-muted" style={{ fontSize: '13px' }}>
                          {address.city}, {address.state} - {address.zipCode}
                        </p>
                        <p className="mb-0 text-muted" style={{ fontSize: '13px' }}>
                          {address.country}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-2 mt-4">
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="flex-grow-1 fw-semibold"
                      onClick={() => handleEdit(address)}
                      disabled={isSubmitting}
                      style={{
                        borderRadius: '8px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.borderColor = 'transparent';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '';
                        e.currentTarget.style.color = '';
                        e.currentTarget.style.borderColor = '';
                      }}
                    >
                      <i className="bi bi-pencil-fill me-2"></i>
                      Edit
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      className="flex-grow-1 fw-semibold"
                      onClick={() => handleDelete(address.id)}
                      disabled={isSubmitting}
                      style={{
                        borderRadius: '8px',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
                        e.currentTarget.style.color = 'white';
                        e.currentTarget.style.borderColor = 'transparent';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = '';
                        e.currentTarget.style.color = '';
                        e.currentTarget.style.borderColor = '';
                      }}
                    >
                      <i className="bi bi-trash-fill me-2"></i>
                      Delete
                    </Button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Card 
          className="text-center border-0 shadow-sm p-5"
          style={{ borderRadius: '15px' }}
        >
          <div className="mb-4">
            <i 
              className="bi bi-geo-alt" 
              style={{ 
                fontSize: '80px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}
            ></i>
          </div>
          <h4 className="fw-bold mb-3">No Addresses Yet</h4>
          <p className="text-muted mb-4">Add a delivery address to get started with your orders</p>
          <Button
            onClick={handleAddNew}
            size="lg"
            className="px-5 py-3 fw-bold"
            style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              border: 'none',
              borderRadius: '50px'
            }}
          >
            <i className="bi bi-plus-circle me-2"></i>
            Add Your First Address
          </Button>
        </Card>
      )}

      <Modal 
        show={showAddModal} 
        onHide={() => {
          setShowAddModal(false);
          setEditingAddress(null);
          reset();
        }}
        centered
        size="lg"
      >
        <Modal.Header 
          closeButton 
          className="border-0 pb-0"
          style={{
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
          }}
        >
          <Modal.Title className="fw-bold d-flex align-items-center">
            <div 
              className="rounded-circle d-flex align-items-center justify-content-center me-3"
              style={{
                width: '45px',
                height: '45px',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white'
              }}
            >
              <i className="bi bi-geo-alt-fill fs-5"></i>
            </div>
            {editingAddress ? 'Edit Address' : 'Add New Address'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body 
          className="p-4"
          style={{
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.02) 100%)'
          }}
        >
          <BsForm onSubmit={handleSubmit(onAddressSubmit)} noValidate>
            <FormInput 
              label="Street Address" 
              name="street" 
              register={register} 
              error={errors.street}
              placeholder="Enter your street address"
            />
            <Row>
              <Col md={6}>
                <FormInput 
                  label="City" 
                  name="city" 
                  register={register} 
                  error={errors.city}
                  placeholder="Enter city"
                />
              </Col>
              <Col md={6}>
                <FormInput 
                  label="State" 
                  name="state" 
                  register={register} 
                  error={errors.state}
                  placeholder="Enter state"
                />
              </Col>
            </Row>
            <Row>
              <Col md={6}>
                <FormInput 
                  label="Zip Code" 
                  name="zipCode" 
                  register={register} 
                  error={errors.zipCode}
                  placeholder="Enter zip code"
                />
              </Col>
              <Col md={6}>
                <FormInput 
                  label="Country" 
                  name="country" 
                  register={register} 
                  error={errors.country}
                  placeholder="Enter country"
                />
              </Col>
            </Row>
            <BsForm.Check
              type="checkbox"
              id="isDefault"
              label="Set as default address"
              className="mb-4"
              {...register('isDefault')}
              style={{ fontSize: '14px' }}
            />
            <div className="d-flex gap-3">
              <Button 
                type="submit" 
                className="flex-grow-1 py-3 fw-bold"
                disabled={isSubmitting}
                style={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  border: 'none',
                  borderRadius: '10px',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {isSubmitting ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" />
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    {editingAddress ? 'Update Address' : 'Save Address'}
                  </>
                )}
              </Button>
              <Button
                variant="outline-secondary"
                className="px-4 py-3 fw-semibold"
                onClick={() => {
                  setShowAddModal(false);
                  setEditingAddress(null);
                  reset();
                }}
                style={{ borderRadius: '10px' }}
              >
                Cancel
              </Button>
            </div>
          </BsForm>
        </Modal.Body>
      </Modal>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </>
  );
};

export default AddressPage;