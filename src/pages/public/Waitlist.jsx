import React, { useState } from 'react';
import { Clock, Flame, CheckCircle2, ArrowRight, Building2, Users } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Waitlist() {
  const { addToast } = useStore();
  const [collegeEmail, setCollegeEmail] = useState('');
  const [institutionName, setInstitutionName] = useState('');
  const [position, setPosition] = useState(47);
  const [joined, setJoined] = useState(false);

  const handleJoinWaitlist = (e) => {
    e.preventDefault();
    if (!collegeEmail || !institutionName) return;
    setJoined(true);
    addToast(
      'Waitlist Spot Secured!',
      `${institutionName} is confirmed at spot #${position}! We will contact your admin with tenant credentials.`,
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Clock size={14} /> Cohort Onboarding Queue
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Join the College Waitlist
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            We onboard regional campuses in bi-weekly rolling batches to ensure high-touch alumni mentor coverage and lab setup support.
          </p>
        </div>

        {/* Waitlist Position Box */}
        <div className="card-paper p-8 sm:p-12 border-2 border-[#F2A93B]/40 shadow-paper text-center space-y-6 max-w-xl mx-auto">
          {joined ? (
            <div className="space-y-4 py-4">
              <div className="w-16 h-16 rounded-full bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center mx-auto border border-[#B6DFC9]">
                <CheckCircle2 size={36} />
              </div>
              <span className="badge-marigold text-sm px-4 py-1 font-bold">
                You're #{position} in line
              </span>
              <h3 className="text-2xl font-bold text-[#14213D]">{institutionName}</h3>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                We've reserved your priority spot in Batch 4. An invitation with your campus single-tenant sandbox URL has been sent to <strong className="text-[#14213D]">{collegeEmail}</strong>.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setJoined(false);
                    setPosition(p => p + 1);
                  }}
                  className="btn-outline text-xs px-4 py-2 font-semibold"
                >
                  Register Another Institution
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleJoinWaitlist} className="space-y-4 text-left">
              <div className="text-center pb-2">
                <span className="text-xs font-mono uppercase text-slate-500 font-bold">
                  Next Available Queue Spot: <strong className="text-[#B87515]">#47</strong>
                </span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  College / University Name
                </label>
                <input
                  type="text"
                  required
                  value={institutionName}
                  onChange={(e) => setInstitutionName(e.target.value)}
                  placeholder="e.g. ABES Engineering College, Ghaziabad"
                  className="input-paper text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Dean / Faculty Coordinator Campus Email
                </label>
                <input
                  type="email"
                  required
                  value={collegeEmail}
                  onChange={(e) => setCollegeEmail(e.target.value)}
                  placeholder="e.g. dean.innovation@abes.ac.in"
                  className="input-paper text-xs"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="btn-primary w-full text-xs sm:text-sm py-3 font-bold shadow-marigold-glow flex items-center justify-center gap-2"
                >
                  <span>Reserve College Spot in Line</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <p className="text-[11px] text-slate-400 text-center">
                Instant confirmation • No financial obligation • 1-semester Pilot included free
              </p>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
