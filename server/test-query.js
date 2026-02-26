import pool from './src/database.js';
(async () => {
  try {
    const page = 1; const limit = 20; const offset = (page - 1) * limit;
    const [rows] = await pool.execute('SELECT * FROM messages ORDER BY created_at DESC LIMIT ? OFFSET ?', [limit.toString(), offset.toString()]);
    console.log("SUCCESS:", rows.length);
  } catch(e) {
    console.error("ERROR:", e.message);
  }
  process.exit(0);
})();
