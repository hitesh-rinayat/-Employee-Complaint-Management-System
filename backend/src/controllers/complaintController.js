const complaintModel = require('../models/complaintModel');

const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
const STATUSES = ['Submitted', 'Under Review', 'Resolved', 'Rejected'];


const generateComplaintId = () => {
  const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const random = Math.floor(1000 + Math.random() * 9000);
  return 'CMP-' + today + '-' + random;
};

const createComplaint = async (req, res) => {
  try {
    const {
      employee_name,
      employee_id,
      email,
      department,
      category,
      subject,
      description,
      priority,
    } = req.body;

    if (!employee_name || !employee_id || !email || !department || !category || !subject || !description || !priority) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    if (!PRIORITIES.includes(priority)) {
      return res.status(400).json({ success: false, message: 'Invalid priority' });
    }

    const complaint = await complaintModel.createComplaint({
      complaint_id: generateComplaintId(),
      employee_name,
      employee_id,
      email,
      department,
      category,
      subject,
      description,
      priority,
    });

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      data: complaint,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const getAllComplaints = async (req, res) => {
  try {
    const complaints = await complaintModel.getAllComplaints();
    res.json({ success: true, data: complaints });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, management_remark } = req.body;

    if (!STATUSES.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status' });
    }

    const complaint = await complaintModel.updateComplaint(id, status, management_remark || '');

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    res.json({ success: true, message: 'Complaint updated', data: complaint });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const complaint = await complaintModel.deleteComplaint(id);

    if (!complaint) {
      return res.status(404).json({ success: false, message: 'Complaint not found' });
    }

    res.json({ success: true, message: 'Complaint deleted' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  createComplaint,
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
};
