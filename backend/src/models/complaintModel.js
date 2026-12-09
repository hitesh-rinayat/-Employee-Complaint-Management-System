const pool = require('../config/db');

const createComplaint = async (data) => {
  const sql = `
    INSERT INTO complaints
    (complaint_id, employee_name, employee_id, email, department, category, subject, description, priority)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
  `;
  const values = [
    data.complaint_id,
    data.employee_name,
    data.employee_id,
    data.email,
    data.department,
    data.category,
    data.subject,
    data.description,
    data.priority,
  ];
  const result = await pool.query(sql, values);
  return result.rows[0];
};

const getAllComplaints = async () => {
  const result = await pool.query('SELECT * FROM complaints ORDER BY id DESC');
  return result.rows;
};

const updateComplaint = async (id, status, remark) => {
  const sql = `
    UPDATE complaints
    SET status = $1, management_remark = $2
    WHERE id = $3
    RETURNING *
  `;
  const result = await pool.query(sql, [status, remark, id]);
  return result.rows[0];
};

const deleteComplaint = async (id) => {
  const result = await pool.query('DELETE FROM complaints WHERE id = $1 RETURNING *', [id]);
  return result.rows[0];
};

module.exports = {
  createComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
};
