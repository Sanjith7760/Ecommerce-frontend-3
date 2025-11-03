// src/pages/account/ProfilePage.jsx

import React, { useEffect } from 'react';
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
  
  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    reset: resetProfile,
    formState: { errors: profileErrors, isSubmitting: isSubmittingProfile },
  } = useForm({
    resolver: yupResolver(profileSchema),
  });

  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    formState: { errors: passwordErrors, isSubmitting: isSubmittingPassword },
  } = useForm({
    resolver: yupResolver(changePasswordSchema),
  });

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

  const onProfileSubmit = async (data) => {
    try {
      await updateUserProfile(user.id, data);
      toast.success('Profile updated successfully!', {
        icon: '✅',
        style: {
          borderRadius: '10px',
          background: '#10b981',
          color: '#fff',
        },
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile.');
    }
  };

  const onPasswordSubmit = async (data) => {
    try {
      const requestData = {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
      };
      await changePassword(user.id, requestData);
      toast.success('Password changed successfully!', {
        icon: '🔒',
        style: {
          borderRadius: '10px',
          background: '#10b981',
          color: '#fff',
        },
      });
      resetPassword();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password.');
    }
  };

  return (
    <>
      <div className="mb-4">
        <h2 className="fw-bold mb-2">
          <i className="bi bi-person-circle me-2" style={{ color: '#667eea' }}></i>
          Profile Settings
        </h2>
        <p className="text-muted mb-0">Manage your personal information</p>
      </div>

      <Row className="g-4">
        {/* Profile Information Card */}
        <Col lg={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%)'
            }}
          >
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-4">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 'bold'
                  }}
                >
                  <i className="bi bi-person-fill"></i>
                </div>
                <div>
                  <h4 className="mb-0 fw-bold">Personal Information</h4>
                  <small className="text-muted">Update your details</small>
                </div>
              </div>

              <BsForm onSubmit={handleSubmitProfile(onProfileSubmit)} noValidate>
                <Row>
                  <Col md={6}>
                    <FormInput
                      label="First Name"
                      name="firstName"
                      register={registerProfile}
                      error={profileErrors.firstName}
                    />
                  </Col>
                  <Col md={6}>
                    <FormInput
                      label="Last Name"
                      name="lastName"
                      register={registerProfile}
                      error={profileErrors.lastName}
                    />
                  </Col>
                </Row>

                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  register={registerProfile}
                  error={profileErrors.email}
                />

                <FormInput
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  register={registerProfile}
                  error={profileErrors.phone}
                  placeholder="+91 9876543210"
                />

                <Button 
                  type="submit" 
                  disabled={isSubmittingProfile}
                  className="w-100 fw-bold py-3"
                  style={{
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(102, 126, 234, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {isSubmittingProfile ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      Save Changes
                    </>
                  )}
                </Button>
              </BsForm>
            </Card.Body>
          </Card>
        </Col>

        {/* Change Password Card */}
        <Col lg={6}>
          <Card 
            className="border-0 shadow-sm h-100"
            style={{
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.05) 0%, rgba(219, 39, 119, 0.05) 100%)'
            }}
          >
            <Card.Body className="p-4">
              <div className="d-flex align-items-center mb-4">
                <div 
                  className="rounded-circle d-flex align-items-center justify-content-center me-3"
                  style={{
                    width: '50px',
                    height: '50px',
                    background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                    color: 'white',
                    fontSize: '20px',
                    fontWeight: 'bold'
                  }}
                >
                  <i className="bi bi-shield-lock-fill"></i>
                </div>
                <div>
                  <h4 className="mb-0 fw-bold">Change Password</h4>
                  <small className="text-muted">Keep your account secure</small>
                </div>
              </div>

              <BsForm onSubmit={handleSubmitPassword(onPasswordSubmit)} noValidate>
                <PasswordInput
                  label="Current Password"
                  name="currentPassword"
                  register={registerPassword}
                  error={passwordErrors.currentPassword}
                  placeholder="Enter current password"
                />

                <PasswordInput
                  label="New Password"
                  name="newPassword"
                  register={registerPassword}
                  error={passwordErrors.newPassword}
                  placeholder="Enter new password"
                />

                <PasswordInput
                  label="Confirm New Password"
                  name="confirmNewPassword"
                  register={registerPassword}
                  error={passwordErrors.confirmNewPassword}
                  placeholder="Confirm new password"
                />

                <div className="alert alert-info d-flex align-items-start mb-3" role="alert">
                  <i className="bi bi-info-circle-fill me-2 mt-1"></i>
                  <small>Password must be at least 6 characters long</small>
                </div>

                <Button 
                  type="submit" 
                  disabled={isSubmittingPassword}
                  className="w-100 fw-bold py-3"
                  style={{
                    background: 'linear-gradient(135deg, #ec4899 0%, #db2777 100%)',
                    border: 'none',
                    borderRadius: '12px',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(236, 72, 153, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {isSubmittingPassword ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2" />
                      Changing...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-key me-2"></i>
                      Change Password
                    </>
                  )}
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