require('dotenv').config();

function getWeekNumber(dateStr) {
  const date = new Date(dateStr);
  const termStart = new Date(process.env.TERM_START_DATE || '2025-09-01');
  const diffDays = Math.floor((date - termStart) / (1000 * 60 * 60 * 24));
  return Math.floor(diffDays / 7);
}

module.exports = { getWeekNumber };