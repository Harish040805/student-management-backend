// routes/attendance.js
import express from 'express';
import pool from '../db.js';
import { requireAuth, requireRole } from '../middlewares/auth.js';

const router = express.Router();

// GET attendance for a section/date (Admin & Staff)
router.get('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { section_id, date } = req.query;
  if (!section_id || !date) return res.status(400).json({ error: 'Missing section_id or date' });

  try {
    const result = await pool.query(`
      SELECT a.id, a.student_id, s.name AS student_name, a.date, a.status, a.marked_by_staff_id
      FROM attendance a
      JOIN students st ON st.id = a.student_id
      JOIN users s ON s.id = st.user_id
      WHERE st.section_id=$1 AND a.date=$2
    `, [section_id, date]);
    res.json({ attendance: result.rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch attendance' });
  }
});

// POST mark attendance (upsert) (Staff/Admin)
router.post('/', requireAuth, requireRole(['admin', 'staff']), async (req, res) => {
  const { records, date } = req.body; // records: [{ student_id, status }]
  if (!records || !date) return res.status(400).json({ error: 'Missing records or date' });

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    for (const r of records) {
      const { student_id, status } = r;
      const existing = await client.query('SELECT id FROM attendance WHERE student_id=$1 AND date=$2', [student_id, date]);
      if (existing.rows.length > 0) {
        await client.query('UPDATE attendance SET status=$1, marked_by_staff_id=$2 WHERE id=$3', [status, req.user.id, existing.rows[0].id]);
      } else {
        await client.query('INSERT INTO attendance (student_id, date, status, marked_by_staff_id) VALUES ($1, $2, $3, $4)', [student_id, date, status, req.user.id]);
      }
    }
    await client.query('COMMIT');
    res.json({ message: 'Attendance recorded successfully' });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error(err);
    res.status(500).json({ error: 'Failed to mark attendance' });
  } finally {
    client.release();
  }
});

export default router;
