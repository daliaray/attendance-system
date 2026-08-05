const express = require('express');
const router = express.Router();
const pool = require('../db');
const { requireAuth, requireRole } = require('../middleware/auth');
const { getWeekNumber } = require('../utils/weekHelper');

router.get('/summary', requireAuth, requireRole('admin'), async (req, res) => {
  const dateStr = req.query.date || new Date().toISOString().slice(0, 10);

  try {
    const [
      [studentsCountRows],
      [classesCountRows],
      [dailyRows],
      [labelRows]
    ] = await Promise.all([
      pool.query('SELECT COUNT(*) AS total FROM students'),
      pool.query('SELECT COUNT(*) AS total FROM classes'),
      pool.query('SELECT status FROM daily_presence WHERE date = ?', [dateStr]),
      pool.query(
        'SELECT label, COUNT(*) AS total FROM weekly_labels WHERE week_number = ? GROUP BY label',
        [getWeekNumber(dateStr)]
      )
    ]);

    const totalStudents = studentsCountRows[0].total;
    const totalClasses = classesCountRows[0].total;
    const presentToday = dailyRows.filter(r => r.status === 1).length;
    const absentToday = dailyRows.filter(r => r.status === 0).length;
    const totalToday = presentToday + absentToday;
    const presentPct = totalToday > 0 ? Math.round((presentToday / totalToday) * 100) : 0;

    const labelCounts = labelRows.reduce((acc, row) => {
      acc[row.label] = row.total;
      return acc;
    }, { Green: 0, Orange: 0, Red: 0 });

    res.json({
      date: dateStr,
      totalStudents,
      totalClasses,
      presentToday,
      absentToday,
      presentPct,
      redCount: labelCounts.Red,
      orangeCount: labelCounts.Orange
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

module.exports = router;