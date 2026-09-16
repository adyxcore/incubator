import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Flame, ArrowRight, UserCheck, Building2, User, DollarSign, CheckCircle2, ShieldCheck } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Login() {
  const { role, setRole, login, addToast } = useStore();
  const [activeTab, setActiveTab] = useState(role || 'student');
  const [email, setEmail] = useState('priya.s@jemtec.edu');
  const [password, setPassword] = useState('••••••••••••');
  const navigate = useNavigate();

  const handleTabChange = (newRole) => {
    setActiveTab(newRole);
    setRole(newRole);
    if (newRole === 'student') {
      setEmail('priya.s@jemtec.edu');
    } else if (newRole === 'admin') {
      setEmail('v.saxena@jemtec.edu');
    } else if (newRole === 'mentor') {
      setEmail('alok.verma@csir-ceeri.res.in');
    } else if (newRole === 'investor') {
      setEmail('rajesh@campusseed.vc');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(activeTab);
    addToast(
      `Logged in as ${activeTab.toUpperCase()}`,
      `Welcome to NexCampus session. Redirecting to your workspace...`,
      'success'
    );
    if (activeTab === 'admin') {
      navigate('/dashboard/admin');
    } else {
      navigate('/dashboard/student');
    }
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto px-4 py-16 sm:py-24 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#F2A93B] mx-auto shadow-md flex items-center justify-center text-[#14213D]">
            <Flame size={24} className="fill-[#14213D]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight">
            Sign In to NexCampus
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Campus Micro-Incubation OS • Select Demo Persona
          </p>
        </div>

        {/* 4 Role Tabs */}
        <div className="card-paper p-6 sm:p-8 space-y-6 shadow-paper border border-[#E5DED2]">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
              Select Demo Role:
            </label>
            <div className="grid grid-cols-4 gap-1 p-1 bg-[#F7F3EB] rounded-xl border border-[#E5DED2]">
              {[
                { id: 'student', label: 'Student' },
                { id: 'mentor', label: 'Mentor' },
                { id: 'admin', label: 'Admin' },
                { id: 'investor', label: 'Investor' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`py-2 text-xs font-bold rounded-lg transition-all capitalize ${
                    activeTab === tab.id
                      ? 'bg-[#14213D] text-white shadow-sm'
                      : 'text-slate-600 hover:text-[#14213D]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Persona Hint */}
          <div className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E5DED2] text-xs text-slate-700">
            {activeTab === 'student' && (
              <span>Active Persona: <strong className="text-[#14213D]">Priya Sharma</strong> (Founder, AgroSense • JEMTEC)</span>
            )}
            {activeTab === 'mentor' && (
              <span>Active Persona: <strong className="text-[#14213D]">Dr. Alok Verma</strong> (Principal Hardware Mentor • CSIR / IIT-R)</span>
            )}
            {activeTab === 'admin' && (
              <span>Active Persona: <strong className="text-[#14213D]">Dr. Vivek Saxena</strong> (Dean of Research & IIC Head • JEMTEC)</span>
            )}
            {activeTab === 'investor' && (
              <span>Active Persona: <strong className="text-[#14213D]">Rajesh Sawhney</strong> (Managing Partner, CampusSeed Syndicate)</span>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Campus or Professional Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-paper text-xs font-medium"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <span className="text-[11px] text-[#B87515] font-semibold cursor-pointer">
                  Demo Auto-Filled
                </span>
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-paper text-xs tracking-widest font-mono"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full text-xs sm:text-sm py-3 font-bold shadow-marigold-glow flex items-center justify-center gap-2"
            >
              <span>Authenticate as {activeTab.toUpperCase()}</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="pt-2 border-t border-[#E5DED2] text-center text-xs text-slate-500">
            New to NexCampus?{' '}
            <Link to="/signup" className="text-[#B87515] font-bold hover:underline">
              Create a free account
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
