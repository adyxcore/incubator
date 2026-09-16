import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, Target, Users, ArrowRight, ShieldCheck, Sparkles, Building2 } from 'lucide-react';
import Layout from '../../components/Layout';

export default function About() {
  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Flame size={14} /> Our Mission
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Democratizing Startup Incubation for Every Campus
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Why brilliant student inventors in Tier-2 and Tier-3 colleges are left behind, and how NexCampus engineered a low-cost digital + campus framework to help any college incubate real ventures.
          </p>
        </div>

        {/* The Problem Statement */}
        <div className="card-paper p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center">
              <Target size={22} />
            </div>
            <h2 className="text-2xl font-bold text-[#14213D] tracking-tight">
              The Problem: The Geography of Innovation Privilege
            </h2>
          </div>
          <div className="space-y-4 text-sm sm:text-base text-slate-700 leading-relaxed">
            <p>
              In elite institutes like IITs, NITs, and BITS, student entrepreneurs are surrounded by multi-crore physical incubators, resident angel investors, and full-time lab directors. IIT-Kanpur alone has incubated over 500 startups backed by massive central funding.
            </p>
            <p>
              Meanwhile, across more than 9,000 engineering and science colleges in Tier-2 and Tier-3 cities — from Greater Noida to Coimbatore, Jaipur to Bhubaneswar — student founders face acute structural barriers:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="card-warm p-4 space-y-2 border border-[#E5DED2]">
                <h4 className="font-bold text-[#14213D] text-sm">High Incubator Capex</h4>
                <p className="text-xs text-slate-600">Building a traditional physical incubator costs ₹3 to ₹5 Crores. Most colleges cannot afford the facility or the administrative overhead.</p>
              </div>
              <div className="card-warm p-4 space-y-2 border border-[#E5DED2]">
                <h4 className="font-bold text-[#14213D] text-sm">Early Idea Mortality</h4>
                <p className="text-xs text-slate-600">Over 80% of student hackathon projects die within 90 days due to lack of early ₹15,000–₹50,000 micro-seed capital for hardware components and cloud servers.</p>
              </div>
              <div className="card-warm p-4 space-y-2 border border-[#E5DED2]">
                <h4 className="font-bold text-[#14213D] text-sm">Mentorship Isolation</h4>
                <p className="text-xs text-slate-600">Alumni who are willing to guide student founders have no structured, async way to help without committing to inconvenient scheduled meetings.</p>
              </div>
              <div className="card-warm p-4 space-y-2 border border-[#E5DED2]">
                <h4 className="font-bold text-[#14213D] text-sm">Siloed Campus Labs</h4>
                <p className="text-xs text-slate-600">Over ₹400 Crores in college CNC machines, 3D printers, and test benches sit locked behind departmental doors instead of being shared with student inventors.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Why Campuses Need NexCampus */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="card-paper p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-bold text-[#14213D]">Why Campuses Need This</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              NexCampus transforms the college incubator from expensive real estate into an agile digital operating system. AI provides instant idea validation and patent checks, alumni pledge micro-seed grants in milestone tranches, and students check out campus lab machines through digital passes.
            </p>
          </div>

          <div className="card-paper p-6 sm:p-8 space-y-3">
            <h3 className="text-lg font-bold text-[#14213D]">Accreditation & NAAC Alignment</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              For college administrators, every incubated project, mentor session, and lab usage hour automatically syncs into institutional compliance sheets for NAAC Criteria 3.2, AICTE IIC, and NIRF Innovation rankings with one click.
            </p>
          </div>
        </div>

        {/* Team Story */}
        <div className="bg-[#14213D] text-white p-8 sm:p-10 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-2">
            <span className="badge-marigold font-bold text-xs uppercase">CosmicBanana Team Story</span>
            <h3 className="text-xl font-bold">Born at JEMTEC, Greater Noida</h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              We are a team of undergraduate builders from JEMTEC who lived this exact problem firsthand. We built NexCampus for the Smart India Hackathon to ensure no student founder is held back simply by the pincode of their college.
            </p>
          </div>
          <Link to="/team" className="btn-primary text-xs px-5 py-3 shrink-0 font-bold">
            Meet Team CosmicBanana <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </Layout>
  );
}
