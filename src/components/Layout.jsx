import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import QrModal from './QrModal';
import Toast from './Toast';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBF8F2] text-[#14213D] relative selection:bg-[#F2A93B]/20 selection:text-[#14213D]">
      {/* Subtle Warm Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[10%] w-[550px] h-[450px] rounded-full bg-[#F2A93B]/5 blur-[120px]" />
        <div className="absolute top-[35%] right-[5%] w-[600px] h-[500px] rounded-full bg-[#2F7D5C]/4 blur-[140px]" />
        <div className="absolute bottom-[5%] left-[20%] w-[600px] h-[400px] rounded-full bg-[#F2A93B]/4 blur-[130px]" />
      </div>

      <Navbar />

      <main className="flex-1 relative z-10">
        {children}
      </main>

      <Footer />

      {/* Global Modals & Notifications */}
      <QrModal />
      <Toast />
    </div>
  );
}
