import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, ExternalLink, Heart, Send, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
    }
  };

  return (
    <footer className="w-full border-t border-[#E5DED2] bg-[#F7F3EB] text-slate-600 text-xs">
      {/* Top Telemetry & Status Bar */}
      <div className="border-b border-[#E5DED2] py-3 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2F7D5C] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#2F7D5C]"></span>
          </span>
          <span className="font-mono text-xs text-[#14213D] font-semibold">
            NexCampus Micro-Incubation Engine • All Services Operational
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-[11px] text-slate-500">
          <span>AI Feasibility Scanner: <strong className="text-[#2F7D5C]">Online</strong></span>
          <span>•</span>
          <span>Milestone Micro-Grants: <strong className="text-[#B87515]">Active</strong></span>
          <span>•</span>
          <Link to="/status" className="text-[#14213D] font-bold hover:underline flex items-center gap-1">
            Live System Status <ExternalLink size={10} />
          </Link>
        </div>
      </div>

      {/* Main Sitemap Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-2 md:grid-cols-5 gap-8">
        {/* Col 1: Brand & Newsletter */}
        <div className="col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#F2A93B] flex items-center justify-center text-[#14213D] shadow-sm">
              <Flame size={18} className="fill-[#14213D]" />
            </div>
            <span className="font-display text-lg font-bold text-[#14213D]">NexCampus</span>
          </div>
          <p className="text-slate-600 text-xs leading-relaxed max-w-sm">
            The low-cost digital + campus micro-incubator framework for higher education institutions. AI validates student ideas, mentors provide async guidance, and micro-grants power prototypes from Idea to Launch.
          </p>
          <div className="pt-1">
            <span className="text-[11px] font-mono text-[#14213D] bg-white border border-[#E5DED2] px-3 py-1.5 rounded-lg shadow-sm font-semibold inline-block">
              Built by CosmicBanana, JEMTEC
            </span>
          </div>

          {/* Newsletter Box */}
          <div className="pt-2 max-w-sm">
            <p className="text-xs font-semibold text-[#14213D] mb-2">Subscribe to Campus Innovation Digest</p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#2F7D5C] bg-[#EDF7F2] p-2.5 rounded-lg border border-[#B6DFC9]">
                <CheckCircle2 size={16} />
                <span>You're on the list! Bi-weekly batch updates incoming.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter campus email..."
                  className="input-paper text-xs py-2 flex-1"
                />
                <button
                  type="submit"
                  className="btn-primary text-xs px-3.5 py-2 shrink-0 flex items-center gap-1 font-semibold"
                >
                  <Send size={12} />
                  <span>Join</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Col 2: Platform Modules */}
        <div>
          <h4 className="font-bold text-[#14213D] uppercase text-xs tracking-wider mb-3">
            Platform
          </h4>
          <ul className="space-y-2 font-medium">
            <li><Link to="/features" className="hover:text-[#F2A93B] transition">Features & Modules</Link></li>
            <li><Link to="/compare" className="hover:text-[#F2A93B] transition">Compare Incubators</Link></li>
            <li><Link to="/pricing" className="hover:text-[#F2A93B] transition">College Pricing</Link></li>
            <li><Link to="/dashboard/student" className="hover:text-[#F2A93B] transition">Student Founder Studio</Link></li>
            <li><Link to="/dashboard/admin" className="hover:text-[#F2A93B] transition">Admin Dashboard</Link></li>
            <li><Link to="/billing" className="hover:text-[#F2A93B] transition">College Billing</Link></li>
          </ul>
        </div>

        {/* Col 3: Campus Programs */}
        <div>
          <h4 className="font-bold text-[#14213D] uppercase text-xs tracking-wider mb-3">
            Campus Ecosystem
          </h4>
          <ul className="space-y-2 font-medium">
            <li><Link to="/events" className="hover:text-[#F2A93B] transition">Demo Day 2026</Link></li>
            <li><Link to="/affiliate" className="hover:text-[#F2A93B] transition">Campus Ambassadors</Link></li>
            <li><Link to="/waitlist" className="hover:text-[#F2A93B] transition">College Waitlist</Link></li>
            <li><Link to="/cart" className="hover:text-[#F2A93B] transition">Founder Merch & Passes</Link></li>
            <li><Link to="/coming-soon" className="hover:text-[#F2A93B] transition">Mobile App (Preview)</Link></li>
            <li><Link to="/blog" className="hover:text-[#F2A93B] transition">Incubator Articles</Link></li>
          </ul>
        </div>

        {/* Col 4: Organization & Legal */}
        <div>
          <h4 className="font-bold text-[#14213D] uppercase text-xs tracking-wider mb-3">
            About & Trust
          </h4>
          <ul className="space-y-2 font-medium">
            <li><Link to="/about" className="hover:text-[#F2A93B] transition">About NexCampus</Link></li>
            <li><Link to="/team" className="hover:text-[#F2A93B] transition">CosmicBanana Team</Link></li>
            <li><Link to="/testimonials" className="hover:text-[#F2A93B] transition">User Testimonials</Link></li>
            <li><Link to="/press" className="hover:text-[#F2A93B] transition">Press & Media Kit</Link></li>
            <li><Link to="/careers" className="hover:text-[#F2A93B] transition">Careers & Open Roles</Link></li>
            <li><Link to="/faq" className="hover:text-[#F2A93B] transition">Frequently Asked Questions</Link></li>
            <li><Link to="/privacy" className="hover:text-[#F2A93B] transition">Privacy & Student IP</Link></li>
            <li><Link to="/security" className="hover:text-[#F2A93B] transition">Security Architecture</Link></li>
            <li><Link to="/contact" className="hover:text-[#F2A93B] transition">Contact Us</Link></li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#E5DED2] py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-xs">
        <p>© 2026 NexCampus Platform. Developed by Team CosmicBanana, JEMTEC. Student ideas remain 100% student IP.</p>
        <div className="flex items-center gap-6 font-medium">
          <Link to="/faq" className="hover:text-[#14213D]">FAQ</Link>
          <Link to="/privacy" className="hover:text-[#14213D]">Privacy Policy</Link>
          <Link to="/security" className="hover:text-[#14213D]">Security</Link>
          <Link to="/status" className="hover:text-[#14213D]">Status</Link>
        </div>
      </div>
    </footer>
  );
}
