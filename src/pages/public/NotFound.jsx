import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowLeft, Home, Sparkles } from 'lucide-react';
import Layout from '../../components/Layout';

export default function NotFound() {
  return (
    <Layout>
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
        <div className="card-paper p-8 sm:p-12 border-2 border-[#E5DED2] max-w-lg mx-auto shadow-paper space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-[#FEF6E9] border border-[#F8CCA4] flex items-center justify-center mx-auto text-[#B87515]">
            <Flame size={32} />
          </div>

          <div className="space-y-2">
            <span className="font-mono text-xs font-bold text-slate-400 uppercase tracking-widest">
              Error 404 • Missing Endpoint
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight">
              This idea hasn't been incubated yet.
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-sm mx-auto">
              It looks like this route never made it out of the ideation phase, or got lost in an archived WhatsApp group chat.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="btn-primary text-xs sm:text-sm px-5 py-2.5 font-bold w-full sm:w-auto"
            >
              <Home size={15} />
              <span>Back to Campus Home</span>
            </Link>
            <Link
              to="/dashboard/student"
              className="btn-outline text-xs sm:text-sm px-5 py-2.5 font-semibold w-full sm:w-auto"
            >
              <Sparkles size={15} />
              <span>Launch Founder Studio</span>
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
