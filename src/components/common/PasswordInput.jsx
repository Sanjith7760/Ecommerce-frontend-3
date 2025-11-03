// src/components/common/PasswordInput.jsx

import React, { useState } from 'react';

const PasswordInput = ({ label, name, register, error, ...props }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="mb-3">
      <label htmlFor={name} className="form-label">
        {label}
      </label>
      <div className="input-group">
        <input
          type={isVisible ? 'text' : 'password'}
          id={name}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          {...register(name)}
          {...props}
        />
        <button
          className="btn btn-outline-secondary"
          type="button"
          onClick={() => setIsVisible(!isVisible)}
        >
          {/* Uses Bootstrap Icons (we imported in main.jsx) */}
          <i className={isVisible ? 'bi bi-eye-slash' : 'bi bi-eye'}></i>
        </button>
        {error && <div className="invalid-feedback">{error.message}</div>}
      </div>
    </div>
  );
};

export default PasswordInput;