// routes/iaMarks.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// POST enter IA marks (Admin/Staff)
router.post('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { student_id, subject_id, ia_number, marks } = req.body;
  if (!student_id || !subject_id || !ia_number || marks == null) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  // Optional: validate ia_number = 1 or 2
  if (![1,2].includes(ia_number)) return res.status(400).json({ error: 'Invalid IA number' });

  try {
    // Check if staff is allowed for this subject+section
    if (req.user.role === 'staff') {
      const staffAllowed = await pool.query(`
        SELECT ss.*
        FROM staff_subjects ss
        JOIN students s ON s.section_id = ss.section_id
        WHERE ss.staff_id=$1 AND ss.subject_id=$2 AND s.id=$3
      `, [req.user.id, subject_id, student_id]);
      if (staffAllowed.rows.length === 0) {
        return res.status(403).json({ error: 'You are not allowed to mark this IA for this student' });
      }
    }

    const existing = await pool.query(`
      SELECT * FROM ia_marks WHERE student_id=$1 AND subject_id=$2 AND ia_number=$3
    `, [student_id, subject_id, ia_number]);

    if (existing.rows.length > 0) {
      await pool.query(`
        UPDATE ia_marks
        SET marks=$1
        WHERE student_id=$2 AND subject_id=$3 AND ia_number=$4
      `, [marks, student_id, subject_id, ia_number]);
    } else {
      await pool.query(`
        INSERT INTO ia_marks (student_id, subject_id, ia_number, marks)
        VALUES ($1, $2, $3, $4)
      `, [student_id, subject_id, ia_number, marks]);
    }

    res.json({ message: 'IA marks recorded successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to record IA marks' });
  }
});

// GET IA marks for student
router.get('/:student_id', requireAuth, requireRole(['admin','staff','student']), async (req, res) => {
  const { student_id } = req.params;

  // student can only view own marks
  if (req.user.role === 'student' && req.user.id != student_id) {
    return res.status(403).json({ error: 'Forbidden' });
  }

  try {
    const result = await pool.query(`
      SELECT ia.id, ia.subject_id, sub.name AS subject_name, ia.ia_number, ia.marks
      FROM ia_marks ia
      JOIN subjects sub ON sub.id = ia.subject_id
      WHERE ia.student_id=$1
    `, [student_id]);
    res.json({ ia_marks: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch IA marks' });
  }
});

export default router;
