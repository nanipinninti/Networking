import pool from './db.js';

async function testConnection() {
  try {
    const [rows] = await pool.query('SELECT * from users LIMIT 1');
    console.log('✅ MySQL connected:', rows[0]);
  } catch (err) {
    console.error('❌ Connection error:', err);
  }
}

testConnection();
