// frontend/src/components/StudentCard.jsx
import React from 'react';

const StudentCard = ({ student }) => {
  return (
    <div className="border rounded p-4 shadow mb-4">
      <h2 className="text-lg font-bold">{student.name}</h2>
      <p>Roll No: {student.roll_no}</p>
      <p>Section: {student.section}</p>
      <p>Admission Year: {student.admission_year}</p>
    </div>
  );
};

export default StudentCard;
