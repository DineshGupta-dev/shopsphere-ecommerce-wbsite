import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50/30 text-gray-900">
      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'font-sans text-sm font-semibold tracking-wide shadow-xl border border-gray-100',
          style: {
            borderRadius: '16px',
            background: '#ffffff',
            color: '#111827',
            padding: '16px 24px',
          },
          success: {
            iconTheme: {
              primary: '#111827',
              secondary: '#ffffff',
            },
          },
        }}
      />
      <Navbar />
      <main className="flex-grow flex flex-col">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
