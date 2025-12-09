// frontend/src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ role }) => {
  return (
    <div className="w-64 h-full bg-gray-100 p-4">
      <ul className="space-y-2">
        {role === 'admin' && (
          <>
            <li><Link to="/admin-dashboard" className="hover:text-blue-600">Dashboard</Link></li>
            <li><Link to="/manage-students" className="hover:text-blue-600">Manage Students</Link></li>
            <li><Link to="/manage-staff" className="hover:text-blue-600">Manage Staff</Link></li>
          </>
        )}
        {role === 'staff' && (
          <>
            <li><Link to="/staff-dashboard" className="hover:text-blue-600">Dashboard</Link></li>
            <li><Link to="/attendance" className="hover:text-blue-600">Attendance</Link></li>
            <li><Link to="/assignments" className="hover:text-blue-600">Assignments</Link></li>
            <li><Link to="/ia-marks" className="hover:text-blue-600">IA Marks</Link></li>
          </>
        )}
        {role === 'student' && (
          <>
            <li><Link to="/student-dashboard" className="hover:text-blue-600">Dashboard</Link></li>
            <li><Link to="/attendance" className="hover:text-blue-600">Attendance</Link></li>
            <li><Link to="/assignments" className="hover:text-blue-600">Assignments</Link></li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
