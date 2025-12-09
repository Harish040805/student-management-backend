// routes/students.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET all students (Admin & Staff)
router.get('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  try {
    let result;
    if (req.user.role === 'admin') {
      result = await pool.query(`
        SELECT s.id, u.name, u.email, s.roll_no, s.section_id, s.admission_year
        FROM students s
        JOIN users u ON u.id = s.user_id
        ORDER BY s.id
      `);
    } else if (req.user.role === 'staff') {
      // staff sees students in sections they manage
      const staffSections = await pool.query(
        'SELECT DISTINCT section_id FROM staff_subjects WHERE staff_id=$1',
        [req.user.id]
      );
      const sectionIds = staffSections.rows.map(r => r.section_id);
      result = await pool.query(`
        SELECT s.id, u.name, u.email, s.roll_no, s.section_id, s.admission_year
        FROM students s
        JOIN users u ON u.id = s.user_id
        WHERE s.section_id = ANY($1::int[])
        ORDER BY s.id
      `, [sectionIds]);
    }
    res.json({ students: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch students' });
  }
});

// GET single student by ID (Admin & Staff)
router.get('/:id', requireAuth, requireRole(['admin', 'staff', 'student']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(`
      SELECT s.id, u.name, u.email, s.roll_no, s.section_id, s.admission_year
      FROM students s
      JOIN users u ON u.id = s.user_id
      WHERE s.id=$1
    `, [id]);

    if (result.rows.length === 0) return res.status(404).json({ error: 'Student not found' });

    // Students can only view their own record
    if (req.user.role === 'student' && req.user.id !== result.rows[0].id) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    res.json({ student: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch student' });
  }
});

// POST create student (Admin & Staff)
router.post('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { user_id, roll_no, section_id, admission_year } = req.body;
  if (!user_id || !roll_no || !section_id || !admission_year) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const query = `
      INSERT INTO students (user_id, roll_no, section_id, admission_year)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const result = await pool.query(query, [user_id, roll_no, section_id, admission_year]);
    res.status(201).json({ student: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create student' });
  }
});

// PUT update student (Admin & Staff)
router.put('/:id', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { id } = req.params;
  const { roll_no, section_id, admission_year } = req.body;

  try {
    const query = `
      UPDATE students
      SET roll_no=$1, section_id=$2, admission_year=$3
      WHERE id=$4
      RETURNING *
    `;
    const result = await pool.query(query, [roll_no, section_id, admission_year, id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Student not found' });
    res.json({ student: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update student' });
  }
});

// DELETE student (Admin & Staff)
router.delete('/:id', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM students WHERE id=$1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete student' });
  }
});

export default router;
