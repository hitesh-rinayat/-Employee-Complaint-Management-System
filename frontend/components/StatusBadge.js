export default function StatusBadge({ status }) {
  const className = 'badge status-' + status.toLowerCase().replace(' ', '-');
  return <span className={className}>{status}</span>;
}
