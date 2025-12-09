// routes/users.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET all users (Admin only)
router.get('/', requireAuth, requireRole(['admin']), async (req, res) => {
  try {
    const result = await pool.query('SELECT id, name, email, role, employee_id, student_id, designation, section, created_at FROM users ORDER BY id');
    res.json({ users: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

// GET single user by ID (Admin only)
router.get('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT id, name, email, role, employee_id, student_id, designation, section, created_at FROM users WHERE id=$1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// PUT update user (Admin only)
router.put('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
  const { id } = req.params;
  const { name, email, role, employee_id, student_id, designation, section } = req.body;

  try {
    const query = `
      UPDATE users
      SET name=$1, email=$2, role=$3, employee_id=$4, student_id=$5, designation=$6, section=$7
      WHERE id=$8
      RETURNING id, name, email, role, employee_id, student_id, designation, section
    `;
    const values = [name, email, role, employee_id || null, student_id || null, designation || null, section || null, id];
    const result = await pool.query(query, values);

    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });

    res.json({ user: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// DELETE user (Admin only)
router.delete('/:id', requireAuth, requireRole(['admin']), async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query('DELETE FROM users WHERE id=$1 RETURNING id', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
