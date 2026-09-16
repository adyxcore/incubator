import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Flame, ArrowRight, Building2, User, ShieldCheck, DollarSign, CheckCircle2 } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Signup() {
  const { setRole, login, addToast } = useStore();
  const [selectedRole, setSelectedRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email) return;

    setRole(selectedRole);
    login(selectedRole, { name, email, college });

    addToast(
      'Account Provisioned',
      `Welcome to NexCampus, ${name}! Your ${selectedRole.toUpperCase()} workspace is ready.`,
      'success'
    );

    if (selectedRole === 'admin') {
      navigate('/dashboard/admin');
    } else {
      navigate('/dashboard/student');
    }
  };

  return (
    <Layout>
      <div className="max-w-xl mx-auto px-4 py-16 sm:py-20 space-y-8">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#F2A93B] mx-auto shadow-md flex items-center justify-center text-[#14213D]">
            <Flame size={24} className="fill-[#14213D]" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight">
            Create Your NexCampus Account
          </h1>
          <p className="text-xs text-slate-500 font-medium">
            Join the Campus Micro-Incubation Network • Select Operating Role
          </p>
        </div>

        {/* Signup Form */}
        <div className="card-paper p-6 sm:p-8 space-y-6 shadow-paper border border-[#E5DED2]">
          {/* 4 Role Selection Cards */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              1. Select Your Incubation Persona:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedRole('student')}
                className={`p-3 rounded-xl border text-center transition ${
                  selectedRole === 'student'
                    ? 'bg-[#FEF6E9] border-[#F2A93B] text-[#14213D] shadow-sm'
                    : 'bg-white border-[#E5DED2] text-slate-600 hover:bg-[#F7F3EB]'
                }`}
              >
                <User size={20} className="mx-auto mb-1 text-[#B87515]" />
                <span className="text-xs font-bold block">Student</span>
                <span className="text-[10px] text-slate-500 block">Free forever</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('mentor')}
                className={`p-3 rounded-xl border text-center transition ${
                  selectedRole === 'mentor'
                    ? 'bg-[#EDF7F2] border-[#2F7D5C] text-[#14213D] shadow-sm'
                    : 'bg-white border-[#E5DED2] text-slate-600 hover:bg-[#F7F3EB]'
                }`}
              >
                <ShieldCheck size={20} className="mx-auto mb-1 text-[#2F7D5C]" />
                <span className="text-xs font-bold block">Mentor</span>
                <span className="text-[10px] text-slate-500 block">Async SLA</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('admin')}
                className={`p-3 rounded-xl border text-center transition ${
                  selectedRole === 'admin'
                    ? 'bg-[#F7F3EB] border-[#14213D] text-[#14213D] shadow-sm'
                    : 'bg-white border-[#E5DED2] text-slate-600 hover:bg-[#F7F3EB]'
                }`}
              >
                <Building2 size={20} className="mx-auto mb-1 text-[#14213D]" />
                <span className="text-xs font-bold block">Admin</span>
                <span className="text-[10px] text-slate-500 block">College lead</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedRole('investor')}
                className={`p-3 rounded-xl border text-center transition ${
                  selectedRole === 'investor'
                    ? 'bg-[#FEF6E9] border-[#F2A93B] text-[#14213D] shadow-sm'
                    : 'bg-white border-[#E5DED2] text-slate-600 hover:bg-[#F7F3EB]'
                }`}
              >
                <DollarSign size={20} className="mx-auto mb-1 text-[#B87515]" />
                <span className="text-xs font-bold block">Investor</span>
                <span className="text-[10px] text-slate-500 block">Micro-seed</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya Sharma"
                className="input-paper text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Campus / Professional Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. priya.s@jemtec.edu"
                className="input-paper text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                College / Institution
              </label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                placeholder="e.g. JEMTEC Greater Noida"
                className="input-paper text-xs"
              />
            </div>

            <button
              type="submit"
              className="btn-primary w-full text-xs sm:text-sm py-3 font-bold shadow-marigold-glow flex items-center justify-center gap-2 mt-2"
            >
              <span>Provision {selectedRole.toUpperCase()} Workspace</span>
              <ArrowRight size={15} />
            </button>
          </form>

          <div className="pt-2 border-t border-[#E5DED2] text-center text-xs text-slate-500">
            Already have an account?{' '}
            <Link to="/login" className="text-[#B87515] font-bold hover:underline">
              Sign in with demo role
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
