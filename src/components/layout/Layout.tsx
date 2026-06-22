import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#F8FFF8] text-[#111827]">
      <Toaster 
        position="top-right"
        toastOptions={{
          className: 'font-sans text-sm font-semibold tracking-wide shadow-xl border border-[#DCFCE7]',
          style: {
            borderRadius: '16px',
            background: '#ffffff',
            color: '#111827',
            padding: '16px 24px',
          },
          success: {
            iconTheme: {
              primary: '#16A34A',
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
