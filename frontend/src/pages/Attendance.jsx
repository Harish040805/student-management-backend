// frontend/src/pages/Attendance.jsx
import React, { useState, useEffect } from 'react';
import api from '../services/api.js';

const Attendance = () => {
  const [date, setDate] = useState('');
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    const fetchStudents = async () => {
      const res = await api.get('/students');
      setStudents(res.data);
      const initial = {};
      res.data.forEach(s => initial[s.id] = 'Present');
      setAttendance(initial);
    };
    fetchStudents();
  }, []);

  const handleChange = (studentId, status) => {
    setAttendance({ ...attendance, [studentId]: status });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/attendance', { date, records: attendance });
    alert('Attendance saved');
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Attendance</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded mb-4"
          required
        />

        <table className="w-full border mb-4">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2">Student</th>
              <th className="border p-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {students.map(s => (
              <tr key={s.id}>
                <td className="border p-2">{s.name}</td>
                <td className="border p-2">
                  <select
                    value={attendance[s.id]}
                    onChange={(e) => handleChange(s.id, e.target.value)}
                    className="border p-1 rounded"
                  >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="OnDuty">OnDuty</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
          Save Attendance
        </button>
      </form>
    </div>
  );
};

export default Attendance;
