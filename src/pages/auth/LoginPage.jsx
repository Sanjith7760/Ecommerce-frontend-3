// src/pages/auth/LoginPage.jsx

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../../validation/authSchemas';
import useAuth from '../../hooks/useAuth';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import FormInput from '../../components/common/FormInput';
import PasswordInput from '../../components/common/PasswordInput';

const LoginPage = () => {
  const [activeTab, setActiveTab] = useState('USER');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      await login(data.email, data.password);
      const user = JSON.parse(localStorage.getItem('user'));
      
      toast.success(`Welcome back, ${user.firstName}!`, {
        icon: '👋',
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      });

      if (user.role === 'ADMIN' && activeTab === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'CUSTOMER' && activeTab === 'USER') {
        navigate(from, { replace: true });
      } else if (user.role === 'ADMIN' && activeTab === 'USER') {
        toast.error("Admins should login through 'Admin' tab");
      } else {
        toast.error("You don't have admin permissions");
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Invalid credentials. Please try again.',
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
          top: '-10%',
          right: '-5%',
          width: '400px',
          height: '400px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          animation: 'float 6s ease-in-out infinite'
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '300px',
          height: '300px',
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          animation: 'float 8s ease-in-out infinite'
        }}
      />

      <div className="container">
        <div className="row justify-content-center">
          {/* Left Side - Welcome Section */}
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
              <h1 className="display-4 fw-bold mb-3">Welcome to Wi-Shop!</h1>
              <p className="lead mb-4">
                Your ultimate destination for fashion, lifestyle, and more. 
                Shop the latest trends with confidence.
              </p>
              <div className="d-flex gap-3 mt-4">
                <div className="d-flex align-items-center">
                  <i className="bi bi-check-circle-fill fs-4 me-2"></i>
                  <span>Secure Payments</span>
                </div>
                <div className="d-flex align-items-center">
                  <i className="bi bi-truck fs-4 me-2"></i>
                  <span>Fast Delivery</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="col-lg-5 col-md-8">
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
                </div>

                {/* Tab Navigation */}
                <div className="d-flex gap-2 mb-4">
                  <button
                    className={`btn flex-grow-1 py-3 fw-semibold ${
                      activeTab === 'USER' 
                        ? 'btn-primary' 
                        : 'btn-outline-secondary'
                    }`}
                    onClick={() => setActiveTab('USER')}
                    style={{
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      background: activeTab === 'USER' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'transparent'
                    }}
                  >
                    <i className="bi bi-person me-2"></i>
                    Customer Login
                  </button>
                  <button
                    className={`btn flex-grow-1 py-3 fw-semibold ${
                      activeTab === 'ADMIN' 
                        ? 'btn-primary' 
                        : 'btn-outline-secondary'
                    }`}
                    onClick={() => setActiveTab('ADMIN')}
                    style={{
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      background: activeTab === 'ADMIN' 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'transparent'
                    }}
                  >
                    <i className="bi bi-shield-lock me-2"></i>
                    Admin Login
                  </button>
                </div>

                <h3 className="text-center mb-4 fw-bold">
                  {activeTab === 'USER' ? 'Welcome Back!' : 'Admin Portal'}
                </h3>
                
                <form onSubmit={handleSubmit(onSubmit)} noValidate>
                  <FormInput
                    label="Email Address"
                    name="email"
                    type="email"
                    register={register}
                    error={errors.email}
                    placeholder="your.email@example.com"
                  />
                  
                  <PasswordInput
                    label="Password"
                    name="password"
                    register={register}
                    error={errors.password}
                    placeholder="Enter your password"
                  />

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
                          Signing In...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-box-arrow-in-right me-2"></i>
                          Sign In
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {activeTab === 'USER' && (
                  <>
                    <div className="text-center mt-4">
                      <p className="text-muted mb-0">
                        Don't have an account?{' '}
                        <Link 
                          to="/register" 
                          className="fw-bold text-decoration-none"
                          style={{ 
                            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                          }}
                        >
                          Create Account
                        </Link>
                      </p>
                    </div>

                    <div className="text-center mt-3">
                      <small className="text-muted">
                        By continuing, you agree to our{' '}
                        <Link to="/terms" className="text-decoration-none">Terms</Link> and{' '}
                        <Link to="/privacy" className="text-decoration-none">Privacy Policy</Link>
                      </small>
                    </div>
                  </>
                )}

                {activeTab === 'ADMIN' && (
                  <div className="alert alert-info mt-4 d-flex align-items-center" role="alert">
                    <i className="bi bi-info-circle-fill me-2"></i>
                    <small>Admin access only. Unauthorized attempts are logged.</small>
                  </div>
                )}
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

export default LoginPage;