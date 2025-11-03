import api from './api';

// Maps to: @PostMapping("/login")
// You were missing "export" on this line
export const loginUser = (credentials) => {
  return api.post('/api/auth/login', credentials);
};

// Maps to: @PostMapping("/register")
// You were likely missing "export" here too
export const registerUser = (userData) => {
  const { firstName, lastName, email, password, phone } = userData;
  
  return api.post('/api/auth/register', {
    firstName,
    lastName,
    email,
    password,
    phone: phone || null,
    role: 'CUSTOMER', 
  });
};