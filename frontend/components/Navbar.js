import Link from 'next/link';

export default function Navbar() {
  return (
    <div className="navbar">
      <div className="navbar-inner">
        <h2>Employee Complaint System</h2>
        <div>
          <Link href="/">Submit Complaint</Link>
          <Link href="/dashboard">Management Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
