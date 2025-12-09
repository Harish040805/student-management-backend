// src/pages/AdminDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Link to="/admin/users" className="p-6 bg-blue-100 rounded shadow hover:bg-blue-200">
          Manage Users
        </Link>

        <Link to="/admin/students" className="p-6 bg-green-100 rounded shadow hover:bg-green-200">
          Manage Students
        </Link>

        <Link to="/admin/staff" className="p-6 bg-purple-100 rounded shadow hover:bg-purple-200">
          Manage Staff
        </Link>

        <Link to="/admin/reports" className="p-6 bg-yellow-100 rounded shadow hover:bg-yellow-200">
          Reports & Analytics
        </Link>

      </div>
    </div>
  );
};

export default AdminDashboard;
