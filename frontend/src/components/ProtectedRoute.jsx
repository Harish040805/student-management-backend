// src/components/ProtectedRoute.jsx
import React from 'react';
import { Navigate } from 'react-router-dom';
import jwtDecode from 'jwt-decode';

const ProtectedRoute = ({ roles, children }) => {
  const token = localStorage.getItem('token');
  if (!token) return <Navigate to="/login" />;

  try {
    const decoded = jwtDecode(token);
    if (!roles.includes(decoded.role)) return <Navigate to="/login" />;
    return children;
  } catch {
    return <Navigate to="/login" />;
  }
};

export default ProtectedRoute;
