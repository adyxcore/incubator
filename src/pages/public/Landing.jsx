import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Flame, ArrowRight, Sparkles, CheckCircle2, TrendingUp, 
  Users, DollarSign, Award, ChevronRight, Lightbulb, Compass, 
  Cpu, Rocket, ShieldCheck, HelpCircle
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Landing() {
  const { startups, setIdeaDraft } = useStore();
  const navigate = useNavigate();
  const [quickInput, setQuickInput] = useState('');

  const handleQuickValidate = (e) => {
    e.preventDefault();
    if (quickInput.trim()) {
      setIdeaDraft({
        title: 'Quick Campus Prototype',
        problem: quickInput,
        solution: 'Automated campus solution addressing student & community needs.',
      });
      navigate('/dashboard/student');
    } else {
      navigate('/dashboard/student');
    }
  };

  const howItWorksSteps = [
    {
      num: 1,
      name: "Idea Submission",
      tag: "Day 0",
      desc: "Student founders enter their technical thesis, target audience, and bill of materials in plain English."
    },
    {
      num: 2,
      name: "AI Validation",
      tag: "Instant Analysis",
      desc: "NexCampus AI scans patent indices, evaluates feasibility, spots market blindspots, and issues a 0-100% score."
    },
    {
      num: 3,
      name: "Mentor Matching",
      tag: "Async Blocker Desk",
      desc: "Connect with verified alumni and industry leaders who answer specific hardware/software hurdles in minutes."
    },
    {
      num: 4,
      name: "Prototype",
      tag: "Milestone Seed",
      desc: "Disburse ₹15k–₹50k micro-grants in tranches as working code and bench test videos are verified."
    },
    {
      num: 5,
      name: "Demo Day",
      tag: "Pitch to Angels",
      desc: "Pitch live to alumni syndicate investors, seed funds, and campus incubators to launch real ventures."
    }
  ];

  return (
    <Layout>
      {/* ── HERO: EVERY CAMPUS HAS IDEAS ── */}
      <section className="relative overflow-hidden pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            {/* Hackathon Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5DED2] text-slate-700 text-xs font-semibold shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-[#F2A93B] animate-pulse" />
              <span>Smart India Hackathon 2026 • Team CosmicBanana (JEMTEC)</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-[#14213D] leading-[1.15]">
              Every campus has ideas.{' '}
              <span className="text-[#B87515] underline decoration-[#F2A93B] decoration-wavy decoration-2">
                Most never leave the WhatsApp group.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed font-normal">
              Most colleges lack proper startup ecosystems — high incubator costs, ideas dying early, and zero mentorship because resources are centralized only in elite institutes like IITs, NITs, and BITS. 
              <strong className="text-[#14213D]"> NexCampus</strong> is a low-cost digital + campus framework that lets <strong className="text-[#2F7D5C]">any college</strong> run a micro-incubator.
            </p>

            {/* CTAs */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/login"
                className="btn-primary text-sm sm:text-base px-8 py-3.5 w-full sm:w-auto font-bold shadow-marigold-glow"
              >
                <span>Launch Student Studio</span>
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/dashboard/admin"
                className="btn-outline text-sm sm:text-base px-6 py-3.5 w-full sm:w-auto font-semibold"
              >
                <span>Admin Command Center</span>
                <ChevronRight size={18} />
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Already have an account?{' '}
              <Link to="/login" className="text-[#F2A93B] font-semibold hover:underline">
                Sign in here →
              </Link>
            </p>

            {/* Quick Interactive Input Teaser */}
            <form onSubmit={handleQuickValidate} className="max-w-2xl mx-auto mt-8 p-2 rounded-2xl bg-white border border-[#E5DED2] flex flex-col sm:flex-row gap-2 shadow-paper">
              <input
                type="text"
                value={quickInput}
                onChange={(e) => setQuickInput(e.target.value)}
                placeholder="Enter technical thesis: e.g. Capacitive NPK soil probe with regional WhatsApp alerts..."
                className="flex-1 px-4 py-3 text-xs sm:text-sm text-[#14213D] placeholder:text-slate-400 focus:outline-none bg-transparent"
              />
              <button
                type="submit"
                className="btn-primary text-xs sm:text-sm px-6 py-3 shrink-0 flex items-center justify-center gap-1.5 font-bold"
              >
                <Sparkles size={16} />
                <span>Validate Idea Free</span>
              </button>
            </form>

            <p className="text-xs text-slate-500 font-medium">
              Free forever for student founders • Client-side SHA-256 IP notarization • Instant feasibility score
            </p>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="border-y border-[#E5DED2] bg-white py-12 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-[#E5DED2]">
            <div className="pt-4 md:pt-0">
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#14213D] mb-1">
                500+
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B87515]">
                Startups Incubated at IIT-Kanpur
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Elite campuses get ₹100Cr+ government grants. Tier-2 & Tier-3 colleges deserve the exact same startup acceleration framework.
              </p>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#2F7D5C] mb-1">
                70% vs 50%
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2F7D5C]">
                Survival Rate Advantage
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Incubated student ventures survive at a 70% rate compared to barely 50% for unguided college teams that disband in 90 days.
              </p>
            </div>

            <div className="pt-4 md:pt-0">
              <div className="font-display text-4xl sm:text-5xl font-extrabold text-[#14213D] mb-1">
                $4.06 Billion
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Incubation Market by 2033
              </p>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Global higher education incubation is booming. NexCampus unlocks this multi-billion dollar wave for every regional Indian college.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS: THE 5-STAGE SEQUENCE (THE ONLY NUMBERED STEPS) ── */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="badge-marigold mb-3">
            <Flame size={14} /> The Incubation Pathway
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#14213D] tracking-tight">
            How NexCampus Works: Idea → Launch
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            A structured, repeatable sequence that guides student inventors from a dorm room concept to a funded Demo Day pitch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {howItWorksSteps.map((step) => (
            <div
              key={step.num}
              className="card-paper-hover p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-lg bg-[#14213D] text-white text-sm font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[#F7F3EB] text-[#14213D] border border-[#E5DED2]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#14213D] mb-2">
                  {step.name}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E5DED2] flex items-center justify-between text-xs font-semibold text-[#B87515]">
                <span>Phase {step.num}</span>
                <ChevronRight size={14} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURE HIGHLIGHTS ── */}
      <section className="py-16 bg-[#F7F3EB] border-t border-[#E5DED2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="badge-green mb-2">Campus Micro-Incubator OS</span>
            <h2 className="text-3xl font-extrabold text-[#14213D]">
              Everything a College Needs to Run an Incubator
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              No ₹5 Crore building required. NexCampus turns existing labs, passionate alumni, and digital workflows into a thriving incubator.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-paper p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FEF6E9] border border-[#F8CCA4] flex items-center justify-center text-[#B87515]">
                <Sparkles size={22} />
              </div>
              <h3 className="text-lg font-bold text-[#14213D]">AI Idea Validation</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Evaluates feasibility, tokenizes engineering claims against patent databases, spots operational risks, and delivers an objective 0-100% score in seconds.
              </p>
            </div>

            <div className="card-paper p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#EDF7F2] border border-[#B6DFC9] flex items-center justify-center text-[#2F7D5C]">
                <Users size={22} />
              </div>
              <h3 className="text-lg font-bold text-[#14213D]">Smart Mentorship Network</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connects student builders with verified alumni and technical scientists through an async blocker desk with rapid response SLAs.
              </p>
            </div>

            <div className="card-paper p-6 space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#FEF6E9] border border-[#F8CCA4] flex items-center justify-center text-[#B87515]">
                <DollarSign size={22} />
              </div>
              <h3 className="text-lg font-bold text-[#14213D]">Micro-Funding Portal</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Alumni and local businesses pledge ₹15k–₹50k micro-seed funds disbursed in structured milestone tranches upon verified GitHub & bench video proof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION BANNER ── */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-[#14213D] text-white p-8 sm:p-12 rounded-3xl relative overflow-hidden shadow-xl space-y-4">
            <span className="badge-marigold font-bold uppercase">
              Smart India Hackathon Prototype
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Ready to incubate student ideas on your campus?
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
              Join colleges onboarding NexCampus to unlock student inventions, provide async mentorship, and fund prototypes without high incubator capex.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/signup" className="btn-primary text-sm sm:text-base px-8 py-3.5 font-bold">
                Register Your College Free
              </Link>
              <Link to="/compare" className="btn-outline text-sm sm:text-base px-6 py-3.5 font-semibold text-[#14213D]">
                Compare with Physical Incubators
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
