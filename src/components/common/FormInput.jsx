// src/components/common/FormInput.jsx

import React from 'react';

// This component integrates with react-hook-form
const FormInput = ({ label, name, register, error, type = 'text', ...props }) => {
  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <input
        type={type}
        id={name}
        className={`form-control ${error ? 'is-invalid' : ''}`}
        {...register(name)} // This connects it to react-hook-form
        {...props}
      />
      {error && <div className="invalid-feedback">{error.message}</div>}
    </div>
  );
};

export default FormInput;