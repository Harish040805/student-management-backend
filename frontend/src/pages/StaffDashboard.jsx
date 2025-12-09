// src/pages/StaffDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const StaffDashboard = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Staff Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <Link to="/staff/attendance" className="p-6 bg-blue-100 rounded shadow hover:bg-blue-200">
          Take Attendance
        </Link>

        <Link to="/staff/assignments" className="p-6 bg-green-100 rounded shadow hover:bg-green-200">
          Manage Assignments
        </Link>

        <Link to="/staff/ia-marks" className="p-6 bg-purple-100 rounded shadow hover:bg-purple-200">
          Enter IA Marks
        </Link>

      </div>
    </div>
  );
};

export default StaffDashboard;
