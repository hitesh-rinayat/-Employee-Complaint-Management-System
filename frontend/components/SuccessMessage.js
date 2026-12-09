export default function SuccessMessage({ complaintId }) {
  return (
    <div className="success-box">
      Complaint submitted successfully. Your Complaint ID is <b>{complaintId}</b>
    </div>
  );
}
