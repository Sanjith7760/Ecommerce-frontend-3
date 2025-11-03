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
  const [activeTab, setActiveTab] = useState('USER'); // 'USER' or 'ADMIN'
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
      
      // We need to check the role *after* login
      const user = JSON.parse(localStorage.getItem('user'));
      
      toast.success('Login Successful!');

      // Redirect based on role and intended page
      if (user.role === 'ADMIN' && activeTab === 'ADMIN') {
        navigate('/admin');
      } else if (user.role === 'CUSTOMER' && activeTab === 'USER') {
        navigate(from, { replace: true });
      } else if (user.role === 'ADMIN' && activeTab === 'USER') {
         toast.error("Admin login not allowed here. Use the 'Admin' tab.");
         // Note: The login was successful, but we don't redirect.
         // Or, you could log them out: auth.logout();
      } else {
         toast.error("You do not have permission to log in as an Admin.");
         // auth.logout();
      }

    } catch (err) {
      toast.error(
        err.response?.data?.message || 'Login failed. Please check your credentials.'
      );
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="card shadow-lg border-0">
            <div className="card-body p-4 p-md-5">
              {/* TABS for User/Admin */}
              <ul className="nav nav-pills nav-fill mb-4">
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'USER' ? 'active' : ''}`}
                    onClick={() => setActiveTab('USER')}
                  >
                    User Login
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link ${activeTab === 'ADMIN' ? 'active' : ''}`}
                    onClick={() => setActiveTab('ADMIN')}
                  >
                    Admin Login
                  </button>
                </li>
              </ul>

              <h3 className="text-center mb-4">
                {activeTab === 'USER' ? 'Welcome Back!' : 'Admin Portal'}
              </h3>
              
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  register={register}
                  error={errors.email}
                  placeholder="name@example.com"
                />
                
                <PasswordInput
                  label="Password"
                  name="password"
                  register={register}
                  error={errors.password}
                  placeholder="******"
                />

                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                    ) : (
                      'Login'
                    )}
                  </button>
                </div>
              </form>

              {activeTab === 'USER' && (
                <div className="text-center mt-4">
                  <p className="text-muted">
                    New to the store?{' '}
                    <Link to="/register">Create an account</Link>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;