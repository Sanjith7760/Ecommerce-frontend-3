// src/components/common/ErrorAlert.jsx

import React from 'react';

const ErrorAlert = ({ message }) => {
  return (
    <div className="alert alert-danger" role="alert">
      <i className="bi bi-exclamation-triangle-fill me-2"></i>
      {message}
    </div>
  );
};

export default ErrorAlert;