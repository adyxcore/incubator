import React, { useState } from 'react';
import { 
  UserCheck, MessageSquare, Clock, CheckCircle2, ShieldCheck, 
  Send, ExternalLink, Cpu, Sparkles, Flame 
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function MentorView() {
  const { user, startups, tickets, createAsyncTicket, addToast } = useStore();
  const [selectedTicketId, setSelectedTicketId] = useState(tickets[0]?.id || 'TICK-101');
  const [replyText, setReplyText] = useState('');

  const activeTicket = tickets.find(t => t.id === selectedTicketId) || tickets[0];
  const assignedVentures = startups.filter(s => s.mentorId === 1 || s.mentorName?.includes('Verma'));

  const handleSendReply = (e) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    addToast('Mentor Async Feedback Sent', `Reply logged to ticket #${activeTicket?.id} and delivered to founder.`, 'success');
    setReplyText('');
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-paper p-6 shadow-paper">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F7D5C] animate-ping" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2F7D5C]">
                Mentor Operations Desk • Async Network
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight mt-1">
              Welcome, {user?.name || 'Dr. Alok Verma'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              IIT Roorkee Alum / CSIR-CEERI • Mentoring {assignedVentures.length} hardware ventures across Tier-2/3 campuses
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="badge-green text-xs font-bold px-3 py-1.5">
              ✓ Async Response SLA: &lt; 2 Minutes
            </span>
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Assigned Student Ventures & Blocker Queue */}
          <div className="space-y-6">
            {/* Assigned Ventures */}
            <div className="card-paper p-5 space-y-3 shadow-paper">
              <h3 className="text-xs font-bold text-[#14213D] uppercase tracking-wider flex items-center gap-1.5">
                <Cpu size={14} className="text-[#B87515]" />
                Your Incubated Cohort Teams
              </h3>
              <div className="space-y-2">
                {assignedVentures.map((v) => (
                  <div key={v.id} className="card-warm p-3 rounded-xl border border-[#E5DED2] text-xs">
                    <div className="flex items-center justify-between font-bold text-[#14213D]">
                      <span>{v.name}</span>
                      <span className="font-mono text-[#2F7D5C]">{v.score}% Feasibility</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{v.college}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Blocker Tickets Queue */}
            <div className="card-paper p-5 space-y-3 shadow-paper">
              <h3 className="text-xs font-bold text-[#14213D] uppercase tracking-wider flex items-center gap-1.5">
                <MessageSquare size={14} className="text-[#2F7D5C]" />
                Incoming Blocker Tickets ({tickets.length})
              </h3>
              <div className="space-y-2">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    onClick={() => setSelectedTicketId(t.id)}
                    className={`p-3 rounded-xl border text-xs cursor-pointer transition ${
                      activeTicket?.id === t.id
                        ? 'bg-[#FEF6E9] border-[#F2A93B] shadow-sm'
                        : 'bg-white border-[#E5DED2] hover:bg-[#F7F3EB]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-bold text-[#14213D]">{t.venture}</span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        t.status === 'Resolved' ? 'badge-green' : 'badge-marigold'
                      }`}>
                        {t.status}
                      </span>
                    </div>
                    <p className="text-slate-600 mt-1 line-clamp-1 font-medium">{t.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Ticket Inspector & Reply Desk */}
          <div className="lg:col-span-2 card-paper p-6 sm:p-8 space-y-6 shadow-paper flex flex-col justify-between">
            {activeTicket ? (
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-[#E5DED2]">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      Ticket #{activeTicket.id}
                    </span>
                    <h2 className="text-xl font-bold text-[#14213D]">{activeTicket.title}</h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Venture: <strong className="text-[#14213D]">{activeTicket.venture}</strong> • Category: {activeTicket.blockerType}
                    </p>
                  </div>
                  <span className="badge-green text-xs font-bold">
                    Target SLA: {activeTicket.responseSla}
                  </span>
                </div>

                <div className="card-warm p-5 rounded-xl border border-[#E5DED2] space-y-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Student Founder Query:</h4>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    "We are testing our capacitive soil sensor on 868MHz LoRa mesh. During transmission burst, VCC drops by 350mV causing microcontroller reset. How should we size the decoupling capacitance?"
                  </p>
                </div>

                {activeTicket.mentorReply && (
                  <div className="p-5 rounded-xl bg-[#EDF7F2] border border-[#B6DFC9] space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#2F7D5C]">Your Logged Feedback:</h4>
                    <p className="text-xs text-slate-700 leading-relaxed">
                      {activeTicket.mentorReply}
                    </p>
                  </div>
                )}

                <form onSubmit={handleSendReply} className="space-y-3 pt-4 border-t border-[#E5DED2]">
                  <label className="block text-xs font-bold text-[#14213D]">Post Technical Recommendation (Async):</label>
                  <textarea
                    rows={4}
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Provide actionable schematic or code suggestion (e.g. Add 220µF low-ESR tantalum capacitor parallel to battery rail...)"
                    className="input-paper text-xs resize-none"
                  />
                  <button
                    type="submit"
                    className="btn-primary text-xs px-6 py-2.5 font-bold shadow-marigold-glow flex items-center gap-2"
                  >
                    <Send size={14} />
                    <span>Deliver Feedback to Student Studio</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500">
                <p>Select a ticket to review and respond.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
