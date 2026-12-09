const pool = require('../config/db');
const createComplaintsTable = require('./createComplaintsTable');

const run = async () => {
  const action = process.argv[2] || 'up';

  try {
    if (action === 'up') {
      await createComplaintsTable.up();
    } else if (action === 'down') {
      await createComplaintsTable.down();
    } else {
      console.log('Use "up" or "down"');
    }
  } catch (error) {
    console.log('Migration failed:', error.message);
  } finally {
    await pool.end();
  }
};

run();
