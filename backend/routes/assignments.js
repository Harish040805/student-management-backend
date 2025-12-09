// routes/assignments.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET assignments for section (Admin/Staff)
router.get('/', requireAuth, requireRole(['admin', 'staff', 'student']), async (req, res) => {
  const { section_id } = req.query;
  if (!section_id) return res.status(400).json({ error: 'Missing section_id' });

  try {
    const result = await pool.query(`
      SELECT a.id, a.title, a.subject_id, sub.name AS subject_name, a.section_id, sec.name AS section_name, a.due_date
      FROM assignments a
      JOIN subjects sub ON sub.id = a.subject_id
      JOIN sections sec ON sec.id = a.section_id
      WHERE a.section_id=$1
      ORDER BY a.due_date DESC
    `, [section_id]);
    res.json({ assignments: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch assignments' });
  }
});

// POST create assignment (Admin/Staff)
router.post('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { title, subject_id, section_id, due_date } = req.body;
  if (!title || !subject_id || !section_id || !due_date) return res.status(400).json({ error: 'Missing required fields' });

  try {
    const query = `
      INSERT INTO assignments (title, subject_id, section_id, due_date)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await pool.query(query, [title, subject_id, section_id, due_date]);
    res.status(201).json({ assignment: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create assignment' });
  }
});

// POST mark submissions / allocate marks (Admin/Staff)
router.post('/submissions', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { assignment_id, submissions } = req.body; // [{ student_id, submitted, marks }]
  if (!assignment_id || !submissions) return res.status(400).json({ error: 'Missing assignment_id or submissions' });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const s of submissions) {
      const { student_id, submitted, marks } = s;
      const existing = await client.query('SELECT * FROM assignment_submissions WHERE assignment_id=$1 AND student_id=$2', [assignment_id, student_id]);
      if (existing.rows.length > 0) {
        await client.query(`
          UPDATE assignment_submissions
          SET submitted=$1, marks=$2, marked_by_staff_id=$3, marked_at=NOW()
          WHERE assignment_id=$4 AND student_id=$5
        `, [submitted, submitted ? marks : null, req.user.id, assignment_id, student_id]);
      } else {
        await client.query(`
          INSERT INTO assignment_submissions (assignment_id, student_id, submitted, marks, marked_by_staff_id, marked_at)
          VALUES ($1, $2, $3, $4, $5, NOW())
        `, [assignment_id, student_id, submitted, submitted ? marks : null, req.user.id]);
      }
    }
    await client.query('COMMIT');
    res.json({ message: 'Submissions updated successfully' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Failed to update submissions' });
  } finally {
    client.release();
  }
});

export default router;
