import React, { useState } from 'react';
import { Award, Flame, Gift, ArrowRight, CheckCircle2, Users, DollarSign } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Affiliate() {
  const { addToast } = useStore();
  const [ambassadorName, setAmbassadorName] = useState('');
  const [collegeName, setCollegeName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const perks = [
    {
      icon: <DollarSign size={22} className="text-[#2F7D5C]" />,
      title: "₹10,000 Milestone Grant Pool",
      desc: "Receive a dedicated student grant pool to fund hackathon prototypes and hardware parts on your campus."
    },
    {
      icon: <Award size={22} className="text-[#B87515]" />,
      title: "National Leadership Certificate",
      desc: "Official Certificate of Incubation Leadership from Team CosmicBanana, backed by JEMTEC innovation council."
    },
    {
      icon: <Gift size={22} className="text-[#B87515]" />,
      title: "Exclusive Founder Merch & Passes",
      desc: "Complimentary heavyweight NexCampus founder hoodies, sticker packs, and VIP passes to Demo Day 2026."
    },
    {
      icon: <Users size={22} className="text-[#2F7D5C]" />,
      title: "Direct Access to VC & Angel Mentors",
      desc: "Private 1-on-1 monthly fireside chats with syndicate angel investors and Tier-1 startup founders."
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!ambassadorName || !studentEmail) return;
    setSubmitted(true);
    addToast(
      'Ambassador Application Submitted!',
      `Welcome ${ambassadorName}! Your referral link for ${collegeName || 'your college'} will be generated in 24 hours.`,
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Award size={14} /> Student Leadership Fellowship
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus Campus Ambassador Program
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Bring NexCampus's micro-incubation framework to your college. Empower student inventors, unlock lab equipment, and earn rewards.
          </p>
        </div>

        {/* Ambassador Perks Grid */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-[#14213D] text-center">What Ambassadors Receive</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {perks.map((p, i) => (
              <div key={i} className="card-paper p-6 space-y-3 shadow-paper hover:border-[#F2A93B] transition">
                <div className="w-10 h-10 rounded-xl bg-[#F7F3EB] border border-[#E5DED2] flex items-center justify-center">
                  {p.icon}
                </div>
                <h4 className="text-base font-bold text-[#14213D]">{p.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Application Card */}
        <div className="card-paper p-8 sm:p-10 border-2 border-[#F2A93B]/40 shadow-paper max-w-2xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h3 className="text-2xl font-bold text-[#14213D]">Apply to Represent Your Campus</h3>
            <p className="text-xs text-slate-600">Takes less than 60 seconds. Open to all enrolled undergraduate & graduate students.</p>
          </div>

          {submitted ? (
            <div className="text-center py-6 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center mx-auto border border-[#B6DFC9]">
                <CheckCircle2 size={28} />
              </div>
              <h4 className="text-xl font-bold text-[#14213D]">You're on Your Way!</h4>
              <p className="text-xs text-slate-600 max-w-sm mx-auto">
                We've sent an onboarding kit and referral tracking kit to <strong className="text-[#14213D]">{studentEmail}</strong>.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="btn-outline text-xs px-4 py-2 font-semibold mt-2"
              >
                Submit for Another Campus
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  value={ambassadorName}
                  onChange={(e) => setAmbassadorName(e.target.value)}
                  placeholder="e.g. Gaurav Sharma"
                  className="input-paper text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">College / Institute Name</label>
                <input
                  type="text"
                  required
                  value={collegeName}
                  onChange={(e) => setCollegeName(e.target.value)}
                  placeholder="e.g. JEMTEC Greater Noida / AKTU affiliated"
                  className="input-paper text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">College Email Address (.edu / official)</label>
                <input
                  type="email"
                  required
                  value={studentEmail}
                  onChange={(e) => setStudentEmail(e.target.value)}
                  placeholder="e.g. student@college.edu.in"
                  className="input-paper text-xs"
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full text-xs sm:text-sm py-3 font-bold shadow-marigold-glow flex items-center justify-center gap-2"
              >
                <span>Submit Ambassador Application</span>
                <ArrowRight size={15} />
              </button>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
