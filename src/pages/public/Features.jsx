import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, Users, DollarSign, Compass, MessageSquare, 
  BarChart3, CheckCircle2, ArrowRight, Flame 
} from 'lucide-react';
import Layout from '../../components/Layout';

export default function Features() {
  const featureList = [
    {
      id: "ai-mentor",
      icon: <Sparkles size={26} className="text-[#B87515]" />,
      iconBg: "bg-[#FEF6E9] border-[#F8CCA4]",
      title: "AI Startup Mentor",
      tag: "Instant Feasibility Analysis",
      description: "Acts as a 24/7 technical co-founder. Tokenizes problem statements, scans patent databases for prior-art collisions, calculates an objective 0-100% feasibility score, and uncovers hidden market risks before founders invest months of work."
    },
    {
      id: "mentorship-network",
      icon: <Users size={26} className="text-[#2F7D5C]" />,
      iconBg: "bg-[#EDF7F2] border-[#B6DFC9]",
      title: "Smart Mentorship Network",
      tag: "Async Blocker Desk",
      description: "Connects student inventors with matched alumni engineers and industry specialists. Eliminates scheduling friction by turning blockers into async tickets where mentors resolve technical issues with rapid SLAs."
    },
    {
      id: "micro-funding",
      icon: <DollarSign size={26} className="text-[#B87515]" />,
      iconBg: "bg-[#FEF6E9] border-[#F8CCA4]",
      title: "Micro-Funding Portal",
      tag: "Milestone-Gated Tranches",
      description: "Replaces risky upfront lump sums with programmatic milestone grants (₹15,000 to ₹50,000). Tranches disburse automatically when students upload verifiable GitHub code merges and physical bench demo videos."
    },
    {
      id: "incubation-program",
      icon: <Compass size={26} className="text-[#14213D]" />,
      iconBg: "bg-[#F7F3EB] border-[#E5DED2]",
      title: "Structured Incubation Program",
      tag: "Idea to Launch Roadmap",
      description: "A battle-tested sprint curriculum guiding students step-by-step through customer problem interviews, component procurement, CAD modeling, prototype assembly, and Demo Day pitch preparation."
    },
    {
      id: "community-hub",
      icon: <MessageSquare size={26} className="text-[#2F7D5C]" />,
      iconBg: "bg-[#EDF7F2] border-[#B6DFC9]",
      title: "Startup Community Hub",
      tag: "Peer Co-Founder Matching",
      description: "Cross-campus peer networking where student hardware developers find software teammates, test beta products with fellow dorm residents, and share spare microcontrollers or 3D printer filaments."
    },
    {
      id: "progress-tracking",
      icon: <BarChart3 size={26} className="text-[#B87515]" />,
      iconBg: "bg-[#FEF6E9] border-[#F8CCA4]",
      title: "Progress Tracking & Accreditation",
      tag: "One-Click NAAC/NIRF Sync",
      description: "Real-time dashboard displaying cohort health, venture milestone completion, and lab machine utilization. College administrators export pre-formatted reports for NAAC Criteria 3.2 and NIRF Innovation audits."
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Comprehensive Campus Framework
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Features Built for College Incubation
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Everything non-metro campuses need to run an active micro-incubator without expensive facilities or administrative bloat.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureList.map((f) => (
            <div
              key={f.id}
              className="card-paper p-8 flex flex-col justify-between hover:border-[#F2A93B] transition-all space-y-4 shadow-paper"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${f.iconBg}`}>
                    {f.icon}
                  </div>
                  <span className="text-[11px] font-semibold px-2.5 py-1 rounded bg-[#F7F3EB] text-[#14213D] border border-[#E5DED2]">
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#14213D] tracking-tight">
                  {f.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {f.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5DED2] flex items-center gap-2 text-xs font-semibold text-[#2F7D5C]">
                <CheckCircle2 size={14} />
                <span>Active in NexCampus Prototype</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center pt-4">
          <Link to="/dashboard/student" className="btn-primary text-sm px-8 py-3.5 inline-flex items-center gap-2 font-bold shadow-marigold-glow">
            <span>Explore All Features in Student Founder Studio</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </Layout>
  );
}
