const express = require('express');
const cors = require('cors');
const complaintRoutes = require('./routes/complaintRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Complaint API is running');
});

app.use('/api/complaints', complaintRoutes);

module.exports = app;
