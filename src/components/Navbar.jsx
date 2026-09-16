import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Flame, Search, ShoppingCart, Menu, X, ArrowRight, 
  Sparkles, CheckCircle2, ChevronDown 
} from 'lucide-react';
import useStore from '../store/useStore';

export default function Navbar() {
  const { role, setRole, cart } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleRoleChange = (newRole) => {
    setRole(newRole);
    if (location.pathname.startsWith('/dashboard')) {
      if (newRole === 'admin') navigate('/dashboard/admin');
      else navigate('/dashboard/student');
    }
  };

  const navLinks = [
    { label: 'Features', path: '/features' },
    { label: 'Compare', path: '/compare' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'Demo Day', path: '/events' },
    { label: 'Team', path: '/team' },
    { label: 'FAQ', path: '/faq' },
  ];

  const totalCartItems = cart.reduce((acc, item) => acc + (item.qty || 1), 0);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5DED2] bg-[#FBF8F2]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#F2A93B] to-[#F59E0B] p-0.5 shadow-md shadow-[#F2A93B]/20 group-hover:scale-105 transition-transform flex items-center justify-center text-[#14213D]">
            <Flame size={22} className="fill-[#14213D] text-[#14213D]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-bold tracking-tight text-[#14213D]">NexCampus</span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#FEF6E9] text-[#B87515] border border-[#F8CCA4] font-bold">
                SIH 2026
              </span>
            </div>
            <p className="text-[10px] text-slate-500 font-medium">
              Micro-Incubation for Colleges
            </p>
          </div>
        </Link>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition-colors hover:text-[#14213D] ${
                  isActive ? 'text-[#F2A93B] font-bold' : 'text-slate-600'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Quick Role Switcher, Cart, Search & Launch CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {/* Global Search Button */}
          <Link
            to="/search"
            aria-label="Search startups, mentors & lab resources"
            className="p-2 rounded-lg text-slate-600 hover:text-[#14213D] hover:bg-[#EDE7DC]/60 transition"
          >
            <Search size={18} />
          </Link>

          {/* Cart Icon */}
          <Link
            to="/cart"
            aria-label="Merchandise and Event passes cart"
            className="p-2 rounded-lg text-slate-600 hover:text-[#14213D] hover:bg-[#EDE7DC]/60 transition relative"
          >
            <ShoppingCart size={18} />
            {totalCartItems > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#F2A93B] text-[#14213D] text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </Link>

          {/* Quick Role Segmented Switcher for SIH Judges */}
          <div className="flex items-center p-1 rounded-xl bg-white border border-[#E5DED2] shadow-sm">
            <span className="text-[10px] font-mono uppercase text-slate-400 px-2 select-none font-semibold">
              Role:
            </span>
            {['student', 'mentor', 'admin', 'investor'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleRoleChange(r)}
                className={`text-xs font-semibold capitalize px-2.5 py-1 rounded-lg transition-all ${
                  role === r
                    ? 'bg-[#14213D] text-white shadow-sm'
                    : 'text-slate-600 hover:text-[#14213D]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          {/* Login Button */}
          <Link
            to="/login"
            className="btn-outline text-xs px-4 py-2 font-semibold"
          >
            Sign In
          </Link>

          {/* Founder Studio Button */}
          <Link
            to="/dashboard/student"
            className="btn-primary text-xs px-4 py-2"
          >
            <span>Launch Studio</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex lg:hidden items-center gap-2">
          <Link
            to="/cart"
            aria-label="Cart"
            className="p-2 rounded-lg text-slate-700 relative"
          >
            <ShoppingCart size={20} />
            {totalCartItems > 0 && (
              <span className="absolute 0 top-0 right-0 w-4 h-4 bg-[#F2A93B] text-[#14213D] text-[10px] font-bold rounded-full flex items-center justify-center">
                {totalCartItems}
              </span>
            )}
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-slate-700 hover:text-[#14213D] focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-b border-[#E5DED2] px-4 pt-3 pb-6 space-y-4 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-slate-700 hover:text-[#14213D] py-2 px-3 rounded-lg hover:bg-[#F7F3EB]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/search"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold text-slate-700 hover:text-[#14213D] py-2 px-3 rounded-lg hover:bg-[#F7F3EB] flex items-center gap-2"
            >
              <Search size={16} /> Search Platform
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-semibold text-slate-700 hover:text-[#14213D] py-2 px-3 rounded-lg hover:bg-[#F7F3EB]"
            >
              Articles & Spotlights
            </Link>
          </div>

          <div className="pt-2 border-t border-[#E5DED2]">
            <p className="text-xs font-mono uppercase text-slate-400 mb-2 font-bold">Switch Demo Persona:</p>
            <div className="grid grid-cols-2 gap-1.5">
              {['student', 'mentor', 'admin', 'investor'].map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => {
                    handleRoleChange(r);
                    setMobileOpen(false);
                  }}
                  className={`text-xs font-semibold capitalize py-2 px-3 rounded-lg border text-center ${
                    role === r
                      ? 'bg-[#14213D] text-white border-[#14213D]'
                      : 'bg-[#FBF8F2] text-slate-700 border-[#E5DED2]'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <Link
              to="/dashboard/student"
              onClick={() => setMobileOpen(false)}
              className="btn-primary text-center text-sm py-2.5"
            >
              Enter Student Studio
            </Link>
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="btn-outline text-center text-sm py-2.5"
            >
              Sign In / Switch Account
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
