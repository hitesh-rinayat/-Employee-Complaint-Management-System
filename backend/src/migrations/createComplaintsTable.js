const pool = require('../config/db');

const up = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS complaints (
      id SERIAL PRIMARY KEY,
      complaint_id VARCHAR(30) UNIQUE NOT NULL,
      employee_name VARCHAR(100) NOT NULL,
      employee_id VARCHAR(50) NOT NULL,
      email VARCHAR(150) NOT NULL,
      department VARCHAR(100) NOT NULL,
      category VARCHAR(100) NOT NULL,
      subject VARCHAR(200) NOT NULL,
      description TEXT NOT NULL,
      priority VARCHAR(20) NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'Submitted',
      management_remark TEXT,
      created_date TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  console.log('complaints table created');
};

const down = async () => {
  await pool.query('DROP TABLE IF EXISTS complaints');
  console.log('complaints table dropped');
};

module.exports = { up, down };
