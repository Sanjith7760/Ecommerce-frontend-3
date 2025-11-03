// src/pages/account/ProfilePage.jsx

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { profileSchema, changePasswordSchema } from '../../validation/authSchemas';
import { Card, Row, Col, Button, Form as BsForm } from 'react-bootstrap';
import FormInput from '../../components/common/FormInput';
import PasswordInput from '../../components/common/PasswordInput';
import useAuth from '../../hooks/useAuth';
import { updateUserProfile, changePassword } from '../../services/userService';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user } = useAuth();
  
  // Profile Update Form
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    reset: resetProfile,
    formState: { errors: profileErrors, isSubmitting: isSubmittingProfile },
  } = useForm({
    resolver: yupResolver(profileSchema),
  });

  // Change Password Form
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: isSubmittingPassword },
  } = useForm({
    resolver: yupResolver(changePasswordSchema),
  });

  // Set default values in profile form once user is loaded
  useEffect(() => {
    if (user) {
      resetProfile({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone || '',
      });
    }
  }, [user, resetProfile]);

  // Profile Update Handler
  const onProfileSubmit = async (data) => {
    try {
      await updateUserProfile(user.id, data);
      toast.success('Profile updated successfully!');
      // Note: We would need to update the user in AuthContext as well
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  // Change Password Handler
  const onPasswordSubmit = async (data) => {
    try {
      const requestData = {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      };
      await changePassword(user.id, requestData);
      toast.success('Password changed successfully!');
      resetPassword();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password.');
    }
  };

  return (
    <>
      <h2 className="mb-4">Profile Settings</h2>
      <Row className="g-4">
        {/* Profile Details Card */}
        <Col lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <h4 className="mb-3">Personal Information</h4>
              <BsForm onSubmit={handleSubmitProfile(onProfileSubmit)} noValidate>
                <FormInput
                  label="First Name"
                  name="firstName"
                  register={registerProfile}
                  error={profileErrors.firstName}
                />
                <FormInput
                  label="Last Name"
                  name="lastName"
                  register={registerProfile}
                  error={profileErrors.lastName}
                />
                <FormInput
                  label="Email"
                  name="email"
                  type="email"
                  register={registerProfile}
                  error={profileErrors.email}
                />
                <FormInput
                  label="Phone"
                  name="phone"
                  type="tel"
                  register={registerProfile}
                  error={profileErrors.phone}
                />
                <Button type="submit" disabled={isSubmittingProfile}>
                  {isSubmittingProfile ? 'Saving...' : 'Save Changes'}
                </Button>
              </BsForm>
            </Card.Body>
          </Card>
        </Col>

        {/* Change Password Card */}
        <Col lg={6}>
          <Card className="shadow-sm border-0">
            <Card.Body className="p-4">
              <h4 className="mb-3">Change Password</h4>
              <BsForm onSubmit={handleSubmitPassword(onPasswordSubmit)} noValidate>
                <PasswordInput
                  label="Current Password"
                  name="currentPassword"
                  register={registerPassword}
                  error={passwordErrors.currentPassword}
                />
                <PasswordInput
                  label="New Password"
                  name="newPassword"
                  register={registerPassword}
                  error={passwordErrors.newPassword}
                />
                <PasswordInput
                  label="Confirm New Password"
                  name="confirmNewPassword"
                  register={registerPassword}
                  error={passwordErrors.confirmNewPassword}
                />
                <Button type="submit" disabled={isSubmittingPassword}>
                  {isSubmittingPassword ? 'Changing...' : 'Change Password'}
                </Button>
              </BsForm>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default ProfilePage;