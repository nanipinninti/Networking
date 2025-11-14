const mysql = require('mysql2/promise');
const dotenv = require('dotenv');
dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_URL,
  user: 'nani',
  password: 'nani',
  database: 'users',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 🔥 Check connection status
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log("✅ MySQL Connection Successful!");
    connection.release(); // release back to pool
  } catch (err) {
    console.error("❌ MySQL Connection Failed!");
    console.error("Error:", err.message);
  }
})();

module.exports = pool;
