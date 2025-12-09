// frontend/src/pages/Home.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Welcome to Student Management System</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link to="/login" className="p-6 bg-blue-100 rounded shadow hover:bg-blue-200">
          Login
        </Link>

        <Link to="/student-dashboard" className="p-6 bg-green-100 rounded shadow hover:bg-green-200">
          Student Dashboard
        </Link>

        <Link to="/staff-dashboard" className="p-6 bg-purple-100 rounded shadow hover:bg-purple-200">
          Staff Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Home;
