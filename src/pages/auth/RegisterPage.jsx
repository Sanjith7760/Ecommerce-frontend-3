// src/pages/auth/RegisterPage.jsx

import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../../validation/authSchemas';
import { registerUser } from '../../services/authService'; // Direct service call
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
      await registerUser(data); // Call the service directly
      toast.success('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      toast.error(
        err.response?.data?.message ||
          'Registration failed. Please try again.'
      );
    }
  };

  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="card shadow-lg border-0">
            <div className="card-body p-4 p-md-5">
              <h3 className="text-center mb-4">Create Your Account</h3>
              
              <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <div className="row">
                  <div className="col-md-6">
                    <FormInput
                      label="First Name"
                      name="firstName"
                      register={register}
                      error={errors.firstName}
                    />
                  </div>
                  <div className="col-md-6">
                    <FormInput
                      label="Last Name"
                      name="lastName"
                      register={register}
                      error={errors.lastName}
                    />
                  </div>
                </div>

                <FormInput
                  label="Email Address"
                  name="email"
                  type="email"
                  register={register}
                  error={errors.email}
                />
                
                <FormInput
                  label="Phone Number (Optional)"
                  name="phone"
                  type="tel"
                  register={register}
                  error={errors.phone}
                />

                <PasswordInput
                  label="Password"
                  name="password"
                  register={register}
                  error={errors.password}
                />

                <PasswordInput
                  label="Confirm Password"
                  name="confirmPassword"
                  register={register}
                  error={errors.confirmPassword}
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
                      'Create Account'
                    )}
                  </button>
                </div>
              </form>

              <div className="text-center mt-4">
                <p className="text-muted">
                  Already have an account? <Link to="/login">Login</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;