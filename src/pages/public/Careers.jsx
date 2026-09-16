import React, { useState } from 'react';
import { Briefcase, MapPin, Clock, ArrowRight, CheckCircle2, Flame } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Careers() {
  const { addToast } = useStore();
  const [appliedRole, setAppliedRole] = useState(null);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');

  const roles = [
    {
      id: "cm-01",
      title: "Campus Community Manager",
      department: "Growth & Student Operations",
      type: "Full-Time / Hybrid",
      location: "New Delhi / Remote",
      desc: "Lead student founder engagement across 40+ partner colleges. Host weekly virtual office hours, coordinate hackathon pipelines, and curate student showcases."
    },
    {
      id: "mo-02",
      title: "Mentor-Ops Coordinator",
      department: "Mentorship Network",
      type: "Full-Time",
      location: "Bengaluru / Remote",
      desc: "Onboard senior alumni, scientists, and engineering managers into NexCampus's async ticket desk. Monitor response SLAs and match domain experts with deep-tech prototypes."
    },
    {
      id: "ca-03",
      title: "Campus Ambassador Lead",
      department: "Student Evangelism",
      type: "Student Fellowship / Part-Time",
      location: "Pan-India Campus Nodes",
      desc: "Empower collegiate builder clubs to establish NexCampus micro-incubator nodes. Organize dorm pitch competitions and distribute prototype micro-grant materials."
    }
  ];

  const handleApply = (e) => {
    e.preventDefault();
    if (!applicantName || !applicantEmail) return;
    addToast(
      'Application Received!',
      `Thank you, ${applicantName}! Your application for "${appliedRole.title}" has been submitted to CosmicBanana talent team.`,
      'success'
    );
    setAppliedRole(null);
    setApplicantName('');
    setApplicantEmail('');
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Briefcase size={14} /> Join the Mission
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Careers at NexCampus
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Help us build the software infrastructure that turns every Indian college into a thriving startup engine.
          </p>
        </div>

        {/* Roles List */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-[#14213D]">Open Positions</h3>
          <div className="space-y-4">
            {roles.map((role) => (
              <div
                key={role.id}
                className="card-paper p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-paper hover:border-[#F2A93B] transition"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-[#B87515] bg-[#FEF6E9] border border-[#F8CCA4] px-2.5 py-0.5 rounded">
                      {role.department}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 font-medium">
                      <Clock size={12} /> {role.type}
                    </span>
                    <span className="text-slate-500 flex items-center gap-1 font-medium">
                      <MapPin size={12} /> {role.location}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-[#14213D]">{role.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {role.desc}
                  </p>
                </div>

                <div>
                  <button
                    onClick={() => setAppliedRole(role)}
                    className="btn-navy text-xs sm:text-sm px-6 py-2.5 font-bold shrink-0 w-full md:w-auto"
                  >
                    <span>Apply for Role</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Application Modal / Inlined Form */}
        {appliedRole && (
          <div className="card-paper p-8 border-2 border-[#F2A93B] shadow-xl space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-[#14213D]">Apply for {appliedRole.title}</h4>
                <p className="text-xs text-slate-500">{appliedRole.department} • {appliedRole.location}</p>
              </div>
              <button
                onClick={() => setAppliedRole(null)}
                className="text-xs text-slate-400 hover:text-[#14213D] font-bold"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={applicantName}
                  onChange={(e) => setApplicantName(e.target.value)}
                  placeholder="e.g. Ananya Sharma"
                  className="input-paper text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={applicantEmail}
                  onChange={(e) => setApplicantEmail(e.target.value)}
                  placeholder="e.g. ananya@college.edu"
                  className="input-paper text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">Portfolio or LinkedIn URL</label>
                <input
                  type="url"
                  placeholder="https://linkedin.com/in/yourprofile"
                  className="input-paper text-xs"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="btn-primary text-xs px-6 py-2.5 font-bold"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </Layout>
  );
}
