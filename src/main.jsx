// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { BrowserRouter } from 'react-router-dom';

// 1. Import Bootstrap CSS
// This is the ONLY place you need to import this file.
import 'bootstrap/dist/css/bootstrap.min.css';

// 2. Import Bootstrap Icons
// This gives you access to the entire Bootstrap icon library
import 'bootstrap-icons/font/bootstrap-icons.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);