const { Pool } = require("pg");

const pool = new Pool({
  host: "localhost",
  port: 5433,
  user: "monitor",
  password: "monitor123",
  database: "errordb",
});

async function saveErrorEvent({ service, message, stack, timestamp }) {
  const { rows } = await pool.query(
    `INSERT INTO error_events (service, message, stack, occurred_at)
     VALUES ($1, $2, $3, $4) RETURNING id`,
    [service, message, stack || null, timestamp || new Date()]
  );
  return rows[0].id;
}

async function saveAnalysis(errorId, { root_cause, suggested_fix, severity }) {
  await pool.query(
    `INSERT INTO ai_analyses (error_id, root_cause, suggested_fix, severity)
     VALUES ($1, $2, $3, $4)`,
    [errorId, root_cause, suggested_fix, severity]
  );
}

async function getAllErrors() {
  const { rows } = await pool.query(
    `SELECT e.id, e.service, e.message, e.stack, e.occurred_at,
            a.root_cause, a.suggested_fix, a.severity
     FROM error_events e
     LEFT JOIN ai_analyses a ON a.error_id = e.id
     ORDER BY e.created_at DESC LIMIT 200`
  );
  return rows;
}

module.exports = { pool, saveErrorEvent, saveAnalysis, getAllErrors };