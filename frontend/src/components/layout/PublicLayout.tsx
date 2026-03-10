import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Menu } from 'lucide-react';

const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-slate-100">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className="text-[#1E3A5F] font-bold text-xl tracking-tight">
              Crown Cuts
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-slate-600 hover:text-[#1E3A5F] font-medium transition-colors">Services</a>
            <a href="#queue" className="text-slate-600 hover:text-[#1E3A5F] font-medium transition-colors">Live Queue</a>
            <Link to="/booking" className="bg-[#1E3A5F] text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-[#2a5285] transition-all">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button className="text-slate-900">
              <Menu className="size-6" />
            </button>
          </div>
        </nav>
      </header>

      <main className="pt-20">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-400">© 2024 Crown Cuts Barbershop. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;