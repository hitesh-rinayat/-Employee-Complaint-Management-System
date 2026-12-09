import './globals.css';
import Navbar from '../components/Navbar';
import ToastProvider from '../components/ToastProvider';

export const metadata = {
  title: 'Employee Complaint System',
  description: 'Submit and manage employee complaints',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ToastProvider />
        <Navbar />
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
