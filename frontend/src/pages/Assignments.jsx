// frontend/src/pages/Assignments.jsx
import React, { useState, useEffect } from 'react';
import api from '../services/api.js';

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ title: '', subject: '', dueDate: '' });

  const fetchAssignments = async () => {
    const res = await api.get('/assignments');
    setAssignments(res.data);
  };

  useEffect(() => {
    fetchAssignments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/assignments', form);
    setForm({ title: '', subject: '', dueDate: '' });
    fetchAssignments();
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Assignments</h1>

      <form className="mb-6" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="border p-2 rounded mr-2"
          required
        />
        <input
          type="text"
          placeholder="Subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="border p-2 rounded mr-2"
          required
        />
        <input
          type="date"
          value={form.dueDate}
          onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          className="border p-2 rounded mr-2"
          required
        />
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Add Assignment</button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Title</th>
            <th className="border p-2">Subject</th>
            <th className="border p-2">Due Date</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map(a => (
            <tr key={a.id}>
              <td className="border p-2">{a.title}</td>
              <td className="border p-2">{a.subject}</td>
              <td className="border p-2">{a.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Assignments;
