// routes/staff.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET all staff (Admin only)
router.get('/', requireAuth, requireRole(['admin']), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT u.id, u.name, u.email, u.employee_id, u.designation, u.section
      FROM users u
      WHERE u.role='staff'
      ORDER BY u.id
    `);
    res.json({ staff: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch staff' });
  }
});

// GET subjects & sections assigned to staff (staff only)
router.get('/my-assignments', requireAuth, requireRole(['staff']), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT ss.subject_id, sub.name AS subject_name, ss.section_id, sec.name AS section_name
      FROM staff_subjects ss
      JOIN subjects sub ON sub.id = ss.subject_id
      JOIN sections sec ON sec.id = ss.section_id
      WHERE ss.staff_id=$1
    `, [req.user.id]);

    res.json({ assignments: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch staff assignments' });
  }
});

// POST assign subject to staff (Admin only)
router.post('/assign-subject', requireAuth, requireRole(['admin']), async (req, res) => {
  const { staff_id, subject_id, section_id } = req.body;
  if (!staff_id || !subject_id || !section_id) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const query = `
      INSERT INTO staff_subjects (staff_id, subject_id, section_id)
      VALUES ($1, $2, $3)
      RETURNING *
    `;
    const result = await pool.query(query, [staff_id, subject_id, section_id]);
    res.status(201).json({ assignment: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to assign subject' });
  }
});

// DELETE subject assignment (Admin only)
router.delete('/assign-subject/:id', requireAuth, requireRole(['admin']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM staff_subjects WHERE id=$1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Assignment not found' });
    res.json({ message: 'Assignment deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete assignment' });
  }
});

export default router;
