const API_URL = process.env.NEXT_PUBLIC_API_URL;

export const createComplaint = async (data) => {
  const res = await fetch(API_URL + '/complaints', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getComplaints = async () => {
  const res = await fetch(API_URL + '/complaints');
  return res.json();
};

export const updateComplaint = async (id, status, management_remark) => {
  const res = await fetch(API_URL + '/complaints/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, management_remark }),
  });
  return res.json();
};

export const deleteComplaint = async (id) => {
  const res = await fetch(API_URL + '/complaints/' + id, {
    method: 'DELETE',
  });
  return res.json();
};
