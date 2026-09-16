import React, { useState } from 'react';
import { testimonials } from '../../data/seed';
import { Quote, Flame, Star, CheckCircle2, Building2, User, ShieldCheck } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Testimonials() {
  const [filter, setFilter] = useState('all');

  const filteredTestimonials = filter === 'all' 
    ? testimonials 
    : testimonials.filter(t => {
        if (filter === 'student') return t.role.toLowerCase().includes('student') || t.role.toLowerCase().includes('founder');
        if (filter === 'mentor') return t.role.toLowerCase().includes('mentor');
        if (filter === 'admin') return t.role.toLowerCase().includes('dean') || t.role.toLowerCase().includes('head');
        return true;
      });

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Campus Voices
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Trusted by Student Founders, Mentors & College Admins
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Hear how NexCampus's micro-incubation framework turns dormant campus ideas into funded, patent-cleared ventures.
          </p>

          {/* Filter Pills */}
          <div className="flex items-center justify-center gap-2 pt-2">
            {[
              { id: 'all', label: 'All Perspectives' },
              { id: 'student', label: 'Student Founders' },
              { id: 'mentor', label: 'Alumni Mentors' },
              { id: 'admin', label: 'College Admins' }
            ].map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setFilter(p.id)}
                className={`text-xs px-4 py-2 rounded-xl font-semibold transition ${
                  filter === p.id
                    ? 'bg-[#14213D] text-white shadow-sm'
                    : 'bg-white border border-[#E5DED2] text-slate-700 hover:bg-[#F7F3EB]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredTestimonials.map((t) => (
            <div
              key={t.id}
              className="card-paper p-8 flex flex-col justify-between space-y-6 shadow-paper hover:border-[#F2A93B] transition"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Quote size={28} className="text-[#F2A93B]" />
                  <div className="flex text-[#F2A93B]">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={14} className="fill-[#F2A93B]" />
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-[#E5DED2]">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#F2A93B]/40"
                />
                <div>
                  <h4 className="text-sm font-bold text-[#14213D]">{t.name}</h4>
                  <p className="text-[11px] text-[#B87515] font-semibold">{t.role}</p>
                  <p className="text-[10px] text-slate-500">{t.college}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social Proof Bar */}
        <div className="card-warm p-8 rounded-2xl flex flex-col sm:flex-row items-center justify-around gap-6 text-center border border-[#E5DED2]">
          <div>
            <div className="font-display text-3xl font-extrabold text-[#14213D]">28+</div>
            <p className="text-xs text-slate-600 uppercase font-semibold tracking-wider mt-1">Student Startups Active</p>
          </div>
          <div className="h-8 w-px bg-[#E5DED2] hidden sm:block" />
          <div>
            <div className="font-display text-3xl font-extrabold text-[#2F7D5C]">₹12.5 Lakhs</div>
            <p className="text-xs text-slate-600 uppercase font-semibold tracking-wider mt-1">Micro-Seed Grants Disbursed</p>
          </div>
          <div className="h-8 w-px bg-[#E5DED2] hidden sm:block" />
          <div>
            <div className="font-display text-3xl font-extrabold text-[#B87515]">&lt; 3 Mins</div>
            <p className="text-xs text-slate-600 uppercase font-semibold tracking-wider mt-1">Average Mentor SLA</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
