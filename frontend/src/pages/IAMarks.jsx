// frontend/src/pages/IAMarks.jsx
import React, { useState, useEffect } from 'react';
import api from '../services/api.js';

const IAMarks = () => {
  const [students, setStudents] = useState([]);
  const [subject, setSubject] = useState('');
  const [iaNumber, setIaNumber] = useState(1);
  const [marks, setMarks] = useState({});

  useEffect(() => {
    const fetchStudents = async () => {
      const res = await api.get('/students');
      setStudents(res.data);
      const initial = {};
      res.data.forEach(s => initial[s.id] = '');
      setMarks(initial);
    };
    fetchStudents();
  }, []);

  const handleChange = (studentId, value) => {
    setMarks({ ...marks, [studentId]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = students.map(s => ({
      studentId: s.id,
      subject,
      iaNumber,
      marks: Number(marks[s.id] || 0)
    }));
    await api.post('/ia-marks', payload);
    alert('IA Marks submitted');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">IA Marks Entry</h1>

      <form onSubmit={handleSubmit} className="mb-6">
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="border p-2 rounded mr-2"
          required
        >
          <option value="">Select Subject</option>
          <option value="Math">Math</option>
          <option value="Science">Science</option>
          <option value="English">English</option>
        </select>

        <select
          value={iaNumber}
          onChange={(e) => setIaNumber(Number(e.target.value))}
          className="border p-2 rounded mr-2"
        >
          <option value={1}>IA 1</option>
          <option value={2}>IA 2</option>
        </select>

        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Submit Marks</button>
      </form>

      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2">Student</th>
            <th className="border p-2">Marks</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id}>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2">
                <input
                  type="number"
                  value={marks[s.id] || ''}
                  onChange={(e) => handleChange(s.id, e.target.value)}
                  className="border p-1 rounded w-20"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default IAMarks;
