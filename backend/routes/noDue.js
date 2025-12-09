// routes/noDue.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET no-due forms (Admin/Staff)
router.get('/', requireAuth, requireRole(['admin','staff']), async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT n.id, n.student_id, u.name AS student_name, n.last_date, n.remarks, n.created_by_staff_id
      FROM no_due_forms n
      JOIN students s ON s.id = n.student_id
      JOIN users u ON u.id = s.user_id
      ORDER BY n.id DESC
    `);
    res.json({ forms: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch no-due forms' });
  }
});

// POST create no-due form (Admin/Staff)
router.post('/', requireAuth, requireRole(['admin','staff']), async (req, res) => {
  const { student_id, last_date, remarks } = req.body;
  if (!student_id || !last_date) return res.status(400).json({ error: 'Missing required fields' });

  try {
    const result = await pool.query(`
      INSERT INTO no_due_forms (student_id, last_date, remarks, created_by_staff_id)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `, [student_id, last_date, remarks || null, req.user.id]);

    res.status(201).json({ form: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create no-due form' });
  }
});

// PUT update no-due form (Admin/Staff)
router.put('/:id', requireAuth, requireRole(['admin','staff']), async (req, res) => {
  const { id } = req.params;
  const { last_date, remarks } = req.body;

  try {
    const result = await pool.query(`
      UPDATE no_due_forms
      SET last_date=$1, remarks=$2
      WHERE id=$3
      RETURNING *
    `, [last_date, remarks || null, id]);

    if (result.rows.length === 0) return res.status(404).json({ error: 'No-due form not found' });
    res.json({ form: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update no-due form' });
  }
});

// DELETE no-due form (Admin/Staff)
router.delete('/:id', requireAuth, requireRole(['admin','staff']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM no_due_forms WHERE id=$1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'No-due form not found' });
    res.json({ message: 'No-due form deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete no-due form' });
  }
});

export default router;
