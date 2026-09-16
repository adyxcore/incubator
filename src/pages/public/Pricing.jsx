import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Flame, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Pricing() {
  const tiers = [
    {
      name: "Pilot",
      price: "₹0",
      period: "Free for 1 Semester",
      badge: "For First Cohort",
      desc: "Perfect for colleges launching their inaugural micro-incubation cohort with zero upfront risk.",
      features: [
        "Up to 25 Student Startup Ventures",
        "Full AI Idea Feasibility & Patent Validation",
        "Async Alumni Mentorship Desk",
        "Milestone Micro-Grant Escrow Tracking",
        "1 Campus Lab Equipment Clearinghouse Node",
        "Standard NAAC Criteria 3.2 CSV Export",
        "Demo Day Virtual Pitch Registration",
      ],
      cta: "Launch Free College Pilot",
      popular: false,
    },
    {
      name: "Growth",
      price: "₹49,999",
      period: "per semester (Unlimited Students)",
      badge: "Most Popular",
      desc: "For colleges expanding incubation across all engineering & science departments with unlimited student participation.",
      features: [
        "Unlimited Student Startup Inventions",
        "Unlimited AI Feasibility & Novelty Scans",
        "Dedicated Alumni Angel Syndicate Matching",
        "Multi-Tranche Micro-Seed Grant Portal",
        "Unlimited Campus Lab Workstation QR Passes",
        "Automated NAAC 3.2, AICTE IIC & NIRF Export",
        "Priority Mentor SLA (< 3 min response)",
        "Campus Demo Day Investor Broadcast",
      ],
      cta: "Onboard College on Growth",
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "multi-campus institutional license",
      badge: "University Consortiums",
      desc: "For university systems and multi-campus educational trusts (e.g. AKTU, VTU, Amity, SRM) with centralized oversight.",
      features: [
        "Multi-Campus Centralized Command Center",
        "Cross-Campus Lab Clearinghouse Grid",
        "Custom Single Sign-On (SAML / Google Workspace)",
        "White-Labeled Institutional Portal & Domain",
        "State Innovation Council API Sync",
        "Dedicated Campus Program Director & Onboarding",
        "Alumni Seed Fund Integration",
      ],
      cta: "Contact Enterprise Desk",
      popular: false,
    }
  ];

  const comparisonFeatures = [
    { name: "Student Use", pilot: "Free Forever", growth: "Free Forever", enterprise: "Free Forever" },
    { name: "Student Ventures Included", pilot: "Up to 25", growth: "Unlimited", enterprise: "Unlimited" },
    { name: "AI Idea Validation Engine", pilot: "Included", growth: "Included", enterprise: "Custom Tuned" },
    { name: "Cryptographic SHA-256 IP Notarization", pilot: "Included", growth: "Included", enterprise: "Included" },
    { name: "Milestone Micro-Grant Escrow", pilot: "Manual Sync", growth: "Automated Tranches", enterprise: "Custom Bank Integration" },
    { name: "Campus Lab Equipment Clearinghouse", pilot: "1 Workstation", growth: "Unlimited Labs", enterprise: "Cross-Campus Fleet" },
    { name: "NAAC Criteria 3.2 & NIRF Reporting", pilot: "Basic Export", growth: "One-Click Instant Sync", enterprise: "Multi-College Audit Suite" },
    { name: "Alumni Mentor Network SLA", pilot: "Standard", growth: "< 3 Min Priority", enterprise: "Dedicated SLA" },
    { name: "Campus Demo Day Pass Allocation", pilot: "Virtual Only", growth: "Hybrid + Investor Pool", enterprise: "Custom Broadcast & VIP" }
  ];

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Institutional Pricing
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Plans for Colleges & Universities
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Student participation is <strong className="text-[#2F7D5C]">always 100% free</strong>. Colleges license NexCampus to run accredited, low-cost micro-incubators.
          </p>

          {/* Student Free Callout */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#EDF7F2] border border-[#B6DFC9] text-[#2F7D5C] text-xs sm:text-sm font-semibold shadow-sm">
            <CheckCircle2 size={16} />
            <span>Students pay ₹0. No credit card required. Free idea validation & mentorship for all students.</span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-2xl p-8 flex flex-col justify-between transition-all ${
                tier.popular
                  ? 'bg-white border-2 border-[#F2A93B] shadow-xl relative'
                  : 'card-paper shadow-paper'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#F2A93B] text-[#14213D] text-xs font-bold px-3 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
                  {tier.badge}
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-[#14213D]">{tier.name}</h3>
                  {!tier.popular && (
                    <span className="text-[11px] font-semibold text-slate-500 bg-[#F7F3EB] px-2 py-0.5 rounded border border-[#E5DED2]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <div className="my-4">
                  <span className="font-display text-4xl font-extrabold text-[#14213D]">
                    {tier.price}
                  </span>
                  <span className="text-xs text-slate-500 block mt-1">
                    {tier.period}
                  </span>
                </div>

                <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                  {tier.desc}
                </p>

                <div className="space-y-3 border-t border-[#E5DED2] pt-6 mb-8">
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                      <CheckCircle2 size={15} className="text-[#2F7D5C] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <Link
                  to="/signup"
                  className={`w-full text-center text-xs sm:text-sm py-3 rounded-xl font-bold transition flex items-center justify-center gap-1.5 ${
                    tier.popular
                      ? 'btn-primary'
                      : 'btn-navy'
                  }`}
                >
                  <span>{tier.cta}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Feature Comparison Table */}
        <div className="card-paper p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-2xl font-bold text-[#14213D]">Plan Comparison Table</h3>
            <p className="text-xs text-slate-600 mt-1">Compare feature limits across Pilot, Growth, and Enterprise tiers.</p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5DED2] bg-[#F7F3EB]">
                  <th className="py-3 px-4 font-bold text-[#14213D]">Feature Capability</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Pilot (Free)</th>
                  <th className="py-3 px-4 font-bold text-[#B87515]">Growth</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Enterprise</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DED2]">
                {comparisonFeatures.map((row, i) => (
                  <tr key={i} className="hover:bg-[#FBF8F2] transition">
                    <td className="py-3 px-4 font-medium text-slate-800">{row.name}</td>
                    <td className="py-3 px-4 text-slate-600">{row.pilot}</td>
                    <td className="py-3 px-4 font-semibold text-[#14213D] bg-[#FEF6E9]/40">{row.growth}</td>
                    <td className="py-3 px-4 text-slate-600">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* FAQ Teaser */}
        <div className="text-center">
          <p className="text-xs text-slate-600">
            Have questions about student licensing, AICTE IIC sync, or multi-campus trusts?{' '}
            <Link to="/faq" className="text-[#B87515] font-bold hover:underline">
              Read our Pricing FAQ →
            </Link>
          </p>
        </div>
      </div>
    </Layout>
  );
}
