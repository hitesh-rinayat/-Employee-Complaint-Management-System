'use client';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { getComplaints } from '../lib/api';
import ComplaintRow from './ComplaintRow';

export default function ComplaintTable() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadComplaints = async () => {
    try {
      const result = await getComplaints();
      if (result.success) {
        setComplaints(result.data);
      } else {
        toast.error(result.message || 'Could not load complaints');
      }
    } catch (err) {
      toast.error('Cannot connect to server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadComplaints();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Management Dashboard ({complaints.length})</h2>

      <div className="table-wrap">
        {complaints.length === 0 ? (
          <div className="empty">No complaints found</div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Complaint ID</th>
                <th>Employee</th>
                <th>Department</th>
                <th>Category</th>
                <th>Subject</th>
                <th>Priority</th>
                <th>Status</th>
                <th>Date</th>
                <th>Manage</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c) => (
                <ComplaintRow key={c.id + '-' + c.status + '-' + (c.management_remark || '')} complaint={c} onChange={loadComplaints} />
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
