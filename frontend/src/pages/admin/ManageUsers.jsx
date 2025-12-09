// src/pages/admin/ManageUsers.jsx
import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'staff' });

  const loadUsers = async () => {
    const res = await api.get('/users');
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/users', form);
    setForm({ name: '', email: '', password: '', role: 'staff' });
    loadUsers();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Manage Users</h2>

      <form className="mb-6 bg-white shadow p-4 rounded" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <input
            className="border p-2 rounded"
            placeholder="Name"
            value={form.name}
            onChange={(e)=>setForm({ ...form, name: e.target.value })}
            required
          />

          <input
            className="border p-2 rounded"
            placeholder="Email"
            value={form.email}
            onChange={(e)=>setForm({ ...form, email: e.target.value })}
            required
          />

          <input
            className="border p-2 rounded"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e)=>setForm({ ...form, password: e.target.value })}
            required
          />

          <select
            className="border p-2 rounded"
            value={form.role}
            onChange={(e)=>setForm({ ...form, role: e.target.value })}
          >
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
            <option value="student">Student</option>
          </select>
        </div>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
          Add User
        </button>
      </form>

      <div className="bg-white shadow rounded p-4">
        <h3 className="text-xl font-bold mb-4">Existing Users</h3>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Role</th>
            </tr>
          </thead>

          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.email}</td>
                <td className="border p-2">{u.role}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>
    </div>
  );
};

export default ManageUsers;
