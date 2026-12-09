'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { createComplaint } from '../lib/api';
import { validateComplaint } from '../lib/validate';
import { DEPARTMENTS, CATEGORIES, PRIORITIES } from '../lib/constants';
import SuccessMessage from './SuccessMessage';

const emptyForm = {
  employee_name: '',
  employee_id: '',
  email: '',
  department: '',
  category: '',
  subject: '',
  description: '',
  priority: '',
};

export default function ComplaintForm() {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [complaintId, setComplaintId] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setComplaintId('');

    const error = validateComplaint(form);
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setLoading(true);
      const result = await createComplaint(form);

      if (result.success) {
        setComplaintId(result.data.complaint_id);
        setForm(emptyForm);
      } else {
        toast.error(result.message || 'Something went wrong');
      }
    } catch (err) {
      toast.error('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card form-card">
      <h2 style={{ marginTop: 0 }}>Submit a Complaint</h2>

      {complaintId && <SuccessMessage complaintId={complaintId} />}

      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label>Employee Name</label>
            <input name="employee_name" value={form.employee_name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Employee ID</label>
            <input name="employee_id" value={form.employee_id} onChange={handleChange} />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Department</label>
            <select name="department" value={form.department} onChange={handleChange}>
              <option value="">Select department</option>
              {DEPARTMENTS.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Complaint Category</label>
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="">Select priority</option>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Subject</label>
          <input name="subject" value={form.subject} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea name="description" rows="5" value={form.description} onChange={handleChange} />
        </div>

        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </form>
    </div>
  );
}
