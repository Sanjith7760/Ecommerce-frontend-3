// src/pages/account/AddressPage.jsx

import React, { useState, useEffect } from 'react';
import { Card, Button, Form as BsForm, ListGroup, Row, Col, Badge } from 'react-bootstrap';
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

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(addressSchema),
  });

  // Fetch the user's full data (including addresses)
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

  // Function to save the full profile with the modified address list
  const saveProfileWithUpdatedAddresses = async (newAddressList) => {
    setIsSubmitting(true);
    try {
      // We must send the *entire* UserProfileDto, not just the addresses
      const profileDto = {
        id: userData.id,
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email,
        phone: userData.phone,
        addresses: newAddressList, // Send the new list
      };
      
      await updateUserProfile(user.id, profileDto);
      toast.success('Address saved!');
      await fetchUser(); // Refresh the list from the DB
      reset(); // Clear the form
    } catch (err) {
      toast.error('Failed to save address.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handler for adding a new address
  const onAddressSubmit = (data) => {
    const newAddressList = [...userData.addresses, data];
    saveProfileWithUpdatedAddresses(newAddressList);
  };

  // Handler for deleting an address
  const handleDelete = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      const newAddressList = userData.addresses.filter((addr) => addr.id !== addressId);
      saveProfileWithUpdatedAddresses(newAddressList);
    }
  };

  if (isLoading) return <AppSpinner />;
  if (error) return <ErrorAlert message={error} />;
  if (!userData) return <p>Could not load user data.</p>;

  return (
    <>
      <h2 className="mb-4">Manage Addresses</h2>
      <Row className="g-4">
        {/* Existing Addresses */}
        <Col lg={7}>
          <Card className="shadow-sm border-0">
            <Card.Header as="h5" className="bg-white">Your Addresses</Card.Header>
            <ListGroup variant="flush">
              {userData.addresses.length > 0 ? (
                userData.addresses.map((address) => (
                  <ListGroup.Item key={address.id} className="p-3">
                    <div className="d-flex justify-content-between">
                      <div>
                        {address.isDefault && <Badge bg="secondary" className="mb-2">Default</Badge>}
                        <p className="mb-1 fw-bold">
                          {address.street}, {address.city}, {address.state} - {address.zipCode}
                        </p>
                        <p className="text-muted mb-0">{address.country}</p>
                      </div>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleDelete(address.id)}
                        disabled={isSubmitting}
                      >
                        <i className="bi bi-trash"></i>
                      </Button>
                    </div>
                  </ListGroup.Item>
                ))
              ) : (
                <ListGroup.Item className="text-muted text-center p-3">
                  You have no saved addresses.
                </ListGroup.Item>
              )}
            </ListGroup>
          </Card>
        </Col>

        {/* Add New Address Form */}
        <Col lg={5}>
          <Card className="shadow-sm border-0">
            <Card.Header as="h5" className="bg-white">Add a New Address</Card.Header>
            <Card.Body>
              <BsForm onSubmit={handleSubmit(onAddressSubmit)} noValidate>
                <FormInput label="Street" name="street" register={register} error={errors.street} />
                <FormInput label="City" name="city" register={register} error={errors.city} />
                <FormInput label="State" name="state" register={register} error={errors.state} />
                <FormInput label="Zip Code" name="zipCode" register={register} error={errors.zipCode} />
                <FormInput label="Country" name="country" register={register} error={errors.country} />
                <BsForm.Check
                  type="checkbox"
                  id="isDefault"
                  label="Set as default address"
                  {...register('isDefault')}
                />
                <Button type="submit" className="mt-3 w-100" disabled={isSubmitting}>
                  {isSubmitting ? 'Saving...' : 'Save Address'}
                </Button>
              </BsForm>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default AddressPage;