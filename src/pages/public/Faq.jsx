import React, { useState } from 'react';
import { faqs } from '../../data/seed';
import { HelpCircle, ChevronDown, ChevronUp, Flame, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';

export default function Faq() {
  const [openIdx, setOpenIdx] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIdx(openIdx === idx ? -1 : idx);
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <HelpCircle size={14} /> Clear Answers
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Everything you need to know about NexCampus micro-incubation for students, mentors, and college administrators.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="card-paper overflow-hidden border border-[#E5DED2] shadow-paper transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full py-5 px-6 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#14213D] hover:bg-[#F7F3EB]/50 transition"
                >
                  <span>{item.question}</span>
                  <span className="p-1 rounded-lg bg-[#F7F3EB] text-[#14213D] shrink-0">
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-[#E5DED2]/60 bg-white">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="card-warm p-8 rounded-2xl text-center space-y-3 border border-[#E5DED2]">
          <h3 className="text-lg font-bold text-[#14213D]">Still have questions?</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Our team from JEMTEC is ready to help your campus launch its first micro-incubation cohort.
          </p>
          <div className="pt-2">
            <Link to="/contact" className="btn-primary text-xs px-5 py-2.5 font-bold inline-flex items-center gap-2">
              <MessageSquare size={14} />
              <span>Contact Support Team</span>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
