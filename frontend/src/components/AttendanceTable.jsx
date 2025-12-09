// frontend/src/components/AttendanceTable.jsx
import React from 'react';

const AttendanceTable = ({ students, attendance, onChange }) => {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">Student</th>
          <th className="border p-2">Present</th>
          <th className="border p-2">Absent</th>
          <th className="border p-2">On Duty</th>
        </tr>
      </thead>
      <tbody>
        {students.map((s) => (
          <tr key={s.id}>
            <td className="border p-2">{s.name}</td>
            <td className="border p-2 text-center">
              <input
                type="radio"
                name={`att-${s.id}`}
                value="Present"
                checked={attendance[s.id] === 'Present'}
                onChange={() => onChange(s.id, 'Present')}
              />
            </td>
            <td className="border p-2 text-center">
              <input
                type="radio"
                name={`att-${s.id}`}
                value="Absent"
                checked={attendance[s.id] === 'Absent'}
                onChange={() => onChange(s.id, 'Absent')}
              />
            </td>
            <td className="border p-2 text-center">
              <input
                type="radio"
                name={`att-${s.id}`}
                value="OnDuty"
                checked={attendance[s.id] === 'OnDuty'}
                onChange={() => onChange(s.id, 'OnDuty')}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default AttendanceTable;
