import React, { useState } from 'react';
import { demoDayAgenda } from '../../data/seed';
import { 
  Calendar, Clock, MapPin, DollarSign, Award, Users, 
  CheckCircle2, ArrowRight, Flame, Video, Download 
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Events() {
  const { addToast } = useStore();
  const [rsvpState, setRsvpState] = useState(false);
  const [attendeeEmail, setAttendeeEmail] = useState('');
  const [attendeeType, setAttendeeType] = useState('Investor');

  const handleRsvp = (e) => {
    e.preventDefault();
    if (!attendeeEmail) return;
    setRsvpState(true);
    addToast(
      'Demo Day RSVP Confirmed!',
      `Pass generated for ${attendeeEmail}. See you in Auditorium Hall A & live stream!`,
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Annual Campus Showcase
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus Demo Day 2026
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            The culminating pitch day where collegiate inventors showcase validated hardware prototypes and live software pilots to alumni angel syndicates and institutional funds.
          </p>
        </div>

        {/* Event Quick Card */}
        <div className="card-paper p-8 sm:p-10 border-2 border-[#F2A93B]/40 shadow-paper space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pb-8 border-b border-[#E5DED2]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center shrink-0">
                <Calendar size={20} />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-semibold uppercase">Date</p>
                <p className="text-sm font-bold text-[#14213D]">{demoDayAgenda.date}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center shrink-0">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-semibold uppercase">Time</p>
                <p className="text-sm font-bold text-[#14213D]">{demoDayAgenda.time}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-semibold uppercase">Format</p>
                <p className="text-xs font-bold text-[#14213D]">{demoDayAgenda.format}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center shrink-0">
                <DollarSign size={20} />
              </div>
              <div>
                <p className="text-[11px] text-slate-500 font-semibold uppercase">Syndicate Pool</p>
                <p className="text-sm font-bold text-[#2F7D5C]">{demoDayAgenda.investorPool}</p>
              </div>
            </div>
          </div>

          {/* Pitch Format Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-warm p-5 space-y-2 border border-[#E5DED2]">
              <h4 className="font-bold text-[#14213D] text-sm">3-Minute Rapid Pitch</h4>
              <p className="text-xs text-slate-600">Strictly 180 seconds focusing on problem thesis, prototype architecture, and customer validation data.</p>
            </div>
            <div className="card-warm p-5 space-y-2 border border-[#E5DED2]">
              <h4 className="font-bold text-[#14213D] text-sm">2-Minute Hardware Bench Demo</h4>
              <p className="text-xs text-slate-600">Live physical functional demonstration on stage with real-time sensor streams and oscilloscope signals.</p>
            </div>
            <div className="card-warm p-5 space-y-2 border border-[#E5DED2]">
              <h4 className="font-bold text-[#14213D] text-sm">Syndicate Seed Pledges</h4>
              <p className="text-xs text-slate-600">Investors and alumni syndicate members commit follow-on seed checks starting from ₹2 Lakhs directly at the booth.</p>
            </div>
          </div>

          {/* RSVP State & Form */}
          <div className="bg-[#14213D] text-white p-6 sm:p-8 rounded-2xl">
            {rsvpState ? (
              <div className="text-center py-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#2F7D5C] text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="text-2xl font-bold">RSVP Confirmed!</h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                  Your registration token <strong className="font-mono text-[#F2A93B]">DEMO2026-VIP-JEMTEC</strong> has been reserved for {attendeeEmail}.
                </p>
                <button
                  onClick={() => setRsvpState(false)}
                  className="btn-primary text-xs px-4 py-2 font-semibold mt-2"
                >
                  Register Another Guest
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvp} className="space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="text-xl font-bold">Reserve Your Pass to Demo Day 2026</h3>
                  <p className="text-xs text-slate-300">Join 30+ angel investors, mentors, and campus incubation heads.</p>
                </div>
                <div className="max-w-xl mx-auto flex flex-col sm:flex-row gap-2">
                  <select
                    value={attendeeType}
                    onChange={(e) => setAttendeeType(e.target.value)}
                    className="bg-white/10 border border-white/20 text-xs text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#F2A93B]"
                  >
                    <option value="Investor" className="text-[#14213D]">Angel / Investor</option>
                    <option value="Mentor" className="text-[#14213D]">Industry Mentor</option>
                    <option value="Admin" className="text-[#14213D]">College Faculty / Admin</option>
                    <option value="Student" className="text-[#14213D]">Student Founder</option>
                  </select>
                  <input
                    type="email"
                    required
                    value={attendeeEmail}
                    onChange={(e) => setAttendeeEmail(e.target.value)}
                    placeholder="Enter professional / campus email..."
                    className="flex-1 bg-white text-[#14213D] px-4 py-2.5 rounded-lg text-xs placeholder:text-slate-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="btn-primary text-xs px-6 py-2.5 shrink-0 font-bold"
                  >
                    Confirm RSVP
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Schedule */}
        <div className="card-paper p-8 space-y-6">
          <h3 className="text-xl font-bold text-[#14213D]">Demo Day Schedule & Tracks</h3>
          <div className="divide-y divide-[#E5DED2]">
            {demoDayAgenda.schedule.map((item, idx) => (
              <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold text-[#B87515] bg-[#FEF6E9] border border-[#F8CCA4] px-2.5 py-1 rounded-md">
                    {item.time}
                  </span>
                  <div>
                    <h4 className="text-sm font-bold text-[#14213D]">{item.session}</h4>
                    <p className="text-xs text-slate-500">{item.speaker}</p>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-[#2F7D5C] self-start sm:self-auto">
                  Stage Track
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
