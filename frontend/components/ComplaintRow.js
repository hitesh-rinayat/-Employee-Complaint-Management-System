'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { updateComplaint, deleteComplaint } from '../lib/api';
import { STATUSES } from '../lib/constants';
import StatusBadge from './StatusBadge';
import PriorityBadge from './PriorityBadge';

export default function ComplaintRow({ complaint, onChange }) {
  const [status, setStatus] = useState(complaint.status);
  const [remark, setRemark] = useState(complaint.management_remark || '');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    try {
      setLoading(true);
      const result = await updateComplaint(complaint.id, status, remark);
      if (result.success) {
        onChange();
      } else {
        toast.error(result.message || 'Update failed');
      }
    } catch (err) {
      toast.error('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const sure = window.confirm('Are you sure you want to delete this complaint?');
    if (!sure) return;

    try {
      setLoading(true);
      const result = await deleteComplaint(complaint.id);
      if (result.success) {
        onChange();
      } else {
        toast.error(result.message || 'Delete failed');
      }
    } catch (err) {
      toast.error('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <tr>
      <td><b>{complaint.complaint_id}</b></td>
      <td>
        {complaint.employee_name}
        <div className="small">{complaint.employee_id}</div>
        <div className="small">{complaint.email}</div>
      </td>
      <td>{complaint.department}</td>
      <td>{complaint.category}</td>
      <td>
        <b>{complaint.subject}</b>
        <div className="small">{complaint.description}</div>
      </td>
      <td><PriorityBadge priority={complaint.priority} /></td>
      <td><StatusBadge status={complaint.status} /></td>
      <td>{new Date(complaint.created_date).toLocaleDateString()}</td>
      <td>
        <div className="manage-box">
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            {STATUSES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <textarea
            placeholder="Management remark"
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />
          <div className="btn-row">
            <button className="btn btn-save" onClick={handleSave} disabled={loading}>Save</button>
            <button className="btn btn-delete" onClick={handleDelete} disabled={loading}>Delete</button>
          </div>
        </div>
      </td>
    </tr>
  );
}
