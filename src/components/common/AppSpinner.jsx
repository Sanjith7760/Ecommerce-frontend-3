// src/components/common/AppSpinner.jsx

import React from 'react';

// A full-page, centered loading spinner
const AppSpinner = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh' }}
    >
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
};

export default AppSpinner;