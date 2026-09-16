import React from 'react';
import { Link } from 'react-router-dom';
import { Check, X, AlertTriangle, ArrowRight, Flame } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Compare() {
  const comparisonRows = [
    {
      criterion: "Setup & Ongoing Cost",
      nexcampus: "₹0 for students; Low-cost semester SaaS for college",
      traditional: "₹3 Cr – ₹5 Cr civil construction & high annual maintenance",
      doingNothing: "₹0 direct cost, but massive opportunity loss and unaccredited student churn"
    },
    {
      criterion: "Setup & Deployment Time",
      nexcampus: "48 Hours (Turnkey cloud onboarding with email/SSO domain)",
      traditional: "12 to 18 Months (Civil works, tenders, hiring administrative staff)",
      doingNothing: "Indefinite latency (Ideas remain dormant in WhatsApp groups)"
    },
    {
      criterion: "Mentorship Access",
      nexcampus: "Async Blocker Desk with < 3 Min Response SLA from verified alumni",
      traditional: "Rigid 30-min scheduled committees; difficult to book industry experts",
      doingNothing: "Zero industry mentorship; academic faculty lack venture & patent insight"
    },
    {
      criterion: "Seed Funding Access",
      nexcampus: "Milestone-gated micro-grants (₹15k–₹50k) disbursed on GitHub & bench video proof",
      traditional: "Bureaucratic lump sums requiring registered company paperwork and months of committee review",
      doingNothing: "Zero micro-capital; students pay out of pocket or abandon prototypes"
    },
    {
      criterion: "Idea Feasibility & Prior-Art Check",
      nexcampus: "AI-driven patent & feasibility analysis with 0-100% score in seconds",
      traditional: "Manual faculty evaluation panel taking 3 to 6 months per batch",
      doingNothing: "No prior-art clearance; students unknowingly clone existing patents"
    },
    {
      criterion: "Campus Lab Machinery Access",
      nexcampus: "Shared digital clearinghouse with QR-code slot reservations",
      traditional: "Departmental silos; expensive equipment often locked behind closed doors",
      doingNothing: "Equipment sits idle 85% of the time outside scheduled lab practicals"
    },
    {
      criterion: "Accreditation Sync (NAAC & NIRF)",
      nexcampus: "One-click automated export mapped directly to NAAC Criteria 3.2 & NIRF Innovation",
      traditional: "Weeks of frantic manual spreadsheet consolidation during audit season",
      doingNothing: "Zero documented student venture metrics for institutional ranking"
    }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Objective Matrix
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus vs. Traditional Incubators vs. Doing Nothing
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            See how a lightweight digital campus micro-incubator compares to a ₹5 Crore physical building or the status quo of WhatsApp group ideas dying every semester.
          </p>
        </div>

        {/* 3-Way Comparison Matrix Table */}
        <div className="card-paper overflow-hidden shadow-paper border border-[#E5DED2]">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5DED2] bg-[#F7F3EB]">
                  <th className="py-4 px-5 font-bold text-[#14213D] text-sm w-1/4">Evaluation Dimension</th>
                  <th className="py-4 px-5 font-bold text-[#14213D] text-sm w-1/4 bg-[#FEF6E9]/70 border-x border-[#F8CCA4]">
                    <div className="flex items-center gap-1.5 text-[#B87515]">
                      <Flame size={16} />
                      <span>NexCampus Micro-Incubator</span>
                    </div>
                  </th>
                  <th className="py-4 px-5 font-bold text-slate-700 text-sm w-1/4">Traditional Incubator (IITs/NITs)</th>
                  <th className="py-4 px-5 font-bold text-slate-500 text-sm w-1/4">"Doing Nothing" (Status Quo)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DED2]">
                {comparisonRows.map((row, index) => (
                  <tr key={index} className="hover:bg-[#FBF8F2] transition">
                    <td className="py-4 px-5 font-bold text-[#14213D] align-top bg-white">
                      {row.criterion}
                    </td>
                    <td className="py-4 px-5 font-semibold text-[#14213D] bg-[#FEF6E9]/30 border-x border-[#F8CCA4] align-top leading-relaxed">
                      <div className="flex items-start gap-1.5">
                        <Check size={16} className="text-[#2F7D5C] shrink-0 mt-0.5" />
                        <span>{row.nexcampus}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-slate-600 align-top leading-relaxed bg-white">
                      <div className="flex items-start gap-1.5">
                        <AlertTriangle size={15} className="text-[#B87515] shrink-0 mt-0.5" />
                        <span>{row.traditional}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-slate-500 align-top leading-relaxed bg-white">
                      <div className="flex items-start gap-1.5">
                        <X size={15} className="text-red-500 shrink-0 mt-0.5" />
                        <span>{row.doingNothing}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom Callout */}
        <div className="card-warm p-8 rounded-2xl text-center space-y-4 border border-[#E5DED2]">
          <h3 className="text-xl font-bold text-[#14213D]">The Verdict</h3>
          <p className="text-xs sm:text-sm text-slate-700 max-w-2xl mx-auto leading-relaxed">
            Non-metro colleges don't need a ₹5 Crore civil project to produce high-impact startups. With NexCampus, your campus can begin incubating student inventions within 48 hours for ₹0 capex.
          </p>
          <div className="pt-2">
            <Link to="/signup" className="btn-primary text-sm px-6 py-3 font-bold shadow-marigold-glow">
              <span>Onboard Your College Now</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
