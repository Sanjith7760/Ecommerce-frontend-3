// src/pages/auth/RegisterPage.jsx

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../validation/authSchemas';
import { registerUser } from '../../services/authService';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import FormInput from '../../components/common/FormInput';
import PasswordInput from '../../components/common/PasswordInput';

const RegisterPage = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data) => {
    try {
      await registerUser(data);
      toast.success('🎉 Registration successful! Please log in to continue.', {
        duration: 4000,
        style: {
          borderRadius: '10px',
          background: '#10b981',
          color: '#fff',
        },
      });
      navigate('/login');
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Registration failed. Email might already exist.',
        {
          icon: '❌',
          style: {
            borderRadius: '10px',
            background: '#ff4444',
            color: '#fff',
          },
        }
      );
    }
  };

  return (
    <div 
      className="min-vh-100 d-flex align-items-center justify-content-center py-5"
      style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Animated Background Circles */}
      <div 
        style={{
          position: 'absolute',
          top: '-5%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          animation: 'float 7s ease-in-out infinite'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-15%',
          left: '-10%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          animation: 'float 9s ease-in-out infinite'
        }}
      />

      <div className="container">
        <div className="row justify-content-center">
          {/* Left Side - Benefits Section */}
          <div className="col-lg-5 d-none d-lg-flex align-items-center">
            <div 
              className="text-white"
              style={{
                animation: 'slideInLeft 0.8s ease-out'
              }}
            >
              <div className="mb-4">
                <div 
                  className="d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                  style={{ 
                    width: '80px', 
                    height: '80px', 
                    background: 'rgba(255, 255, 255, 0.2)',
                    backdropFilter: 'blur(10px)',
                    fontWeight: 'bold',
                    fontSize: '36px',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)'
                  }}
                >
                  Wi
                </div>
              </div>
              <h1 className="display-4 fw-bold mb-3">Join Wi-Shop Today!</h1>
              <p className="lead mb-4">
                Create your account and unlock exclusive benefits
              </p>
              
              <div className="mt-4">
                <div className="d-flex align-items-start mb-3">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <i className="bi bi-gift fs-4"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Exclusive Deals</h5>
                    <p className="mb-0 opacity-75">Get access to member-only offers and discounts</p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-3">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <i className="bi bi-lightning-charge fs-4"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Fast Checkout</h5>
                    <p className="mb-0 opacity-75">Save your addresses and payment methods</p>
                  </div>
                </div>

                <div className="d-flex align-items-start">
                  <div 
                    className="rounded-circle d-flex align-items-center justify-content-center me-3"
                    style={{
                      width: '50px',
                      height: '50px',
                      background: 'rgba(255, 255, 255, 0.2)',
                      backdropFilter: 'blur(10px)'
                    }}
                  >
                    <i className="bi bi-box-seam fs-4"></i>
                  </div>
                  <div>
                    <h5 className="mb-1">Order Tracking</h5>
                    <p className="mb-0 opacity-75">Track all your orders in one place</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Registration Form */}
          <div className="col-lg-6 col-md-9">
            <div 
              className="card border-0 shadow-lg"
              style={{
                borderRadius: '20px',
                backdropFilter: 'blur(10px)',
                background: 'rgba(255, 255, 255, 0.95)',
                animation: 'slideInRight 0.8s ease-out'
              }}
            >
              <div className="card-body p-4 p-md-5">
                {/* Logo for Mobile */}
                <div className="text-center mb-4 d-lg-none">
                  <div 
                    className="d-inline-flex align-items-center justify-content-center rounded-circle mb-2"
                    style={{ 
                      width: '60px', 
                      height: '60px', 
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontWeight: 'bold',
                      fontSize: '24px',
                      color: 'white'
                    }}
                  >
                    Wi
                  </div>
                  <h3 className="fw-bold mt-2">Join Wi-Shop</h3>
                </div>

                <h3 className="text-center mb-1 fw-bold d-none d-lg-block">Create Your Account</h3>
                <p className="text-center text-muted mb-4 d-none d-lg-block">
                  Fill in your details to get started
                </p>
                
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <FormInput
                        label="First Name"
                        name="firstName"
                        register={register}
                        error={errors.firstName}
                        placeholder="John"
                      />
                    </div>
                    <div className="col-md-6">
                      <FormInput
                        label="Last Name"
                        name="lastName"
                        register={register}
                        error={errors.lastName}
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email}
                    placeholder="john.doe@example.com"
                  />
                  
                  <FormInput
                    label="Phone Number (Optional)"
                    name="phone"
                    type="tel"
                    register={register}
                    error={errors.phone}
                    placeholder="+91 9876543210"
                  />

                  <PasswordInput
                    label="Password"
                    name="password"
                    register={register}
                    error={errors.password}
                    placeholder="Minimum 6 characters"
                  />

                  <PasswordInput
                    label="Confirm Password"
                    name="confirmPassword"
                    register={register}
                    error={errors.confirmPassword}
                    placeholder="Re-enter your password"
                  />

                  <div className="form-check mb-3">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      id="agreeTerms"
                      required
                    />
                    <label className="form-check-label small" htmlFor="agreeTerms">
                      I agree to the{' '}
                      <Link to="/terms" className="text-decoration-none">Terms & Conditions</Link>
                      {' '}and{' '}
                      <Link to="/privacy" className="text-decoration-none">Privacy Policy</Link>
                    </label>
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg py-3 fw-bold"
                      disabled={isSubmitting}
                      style={{
                        borderRadius: '12px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        border: 'none',
                        transition: 'transform 0.2s ease',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
                      onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                      {isSubmitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" />
                          Creating Account...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-person-plus me-2"></i>
                          Create Account
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    Already have an account?{' '}
                    <Link 
                      to="/login" 
                      className="fw-bold text-decoration-none"
                      style={{ 
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                      }}
                    >
                      Sign In
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;