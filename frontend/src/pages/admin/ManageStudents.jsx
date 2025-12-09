// src/pages/admin/ManageStudents.jsx
import React, { useEffect, useState } from 'react';
import api from '../../services/api.js';

const ManageStudents = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: '',
    roll: '',
    department: '',
    year: ''
  });

  const loadStudents = async () => {
    const res = await api.get('/students');
    setStudents(res.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/students', form);
    setForm({ name: '', roll: '', department: '', year: '' });
    loadStudents();
  };

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-4">Manage Students</h2>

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
            placeholder="Roll No"
            value={form.roll}
            onChange={(e)=>setForm({ ...form, roll: e.target.value })}
            required
          />

          <input
            className="border p-2 rounded"
            placeholder="Department"
            value={form.department}
            onChange={(e)=>setForm({ ...form, department: e.target.value })}
            required
          />

          <input
            className="border p-2 rounded"
            placeholder="Year"
            value={form.year}
            onChange={(e)=>setForm({ ...form, year: e.target.value })}
            required
          />
        </div>

        <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">
          Add Student
        </button>
      </form>

      <div className="bg-white shadow rounded p-4">

        <h3 className="text-xl font-bold mb-4">Existing Students</h3>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Name</th>
              <th className="border p-2">Roll</th>
              <th className="border p-2">Department</th>
              <th className="border p-2">Year</th>
            </tr>
          </thead>

          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td className="border p-2">{s.name}</td>
                <td className="border p-2">{s.roll}</td>
                <td className="border p-2">{s.department}</td>
                <td className="border p-2">{s.year}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
};

export default ManageStudents;
