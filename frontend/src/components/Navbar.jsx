// frontend/src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ role }) => {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <div className="font-bold text-xl">SMS</div>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        {role === 'admin' && <Link to="/admin-dashboard">Admin</Link>}
        {role === 'staff' && <Link to="/staff-dashboard">Staff</Link>}
        {role === 'student' && <Link to="/student-dashboard">Student</Link>}
        <Link to="/login">Logout</Link>
      </div>
    </nav>
  );
};

export default Navbar;
