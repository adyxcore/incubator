import React from 'react';
import { cosmicBananaTeam } from '../../data/seed';
import { Github, Linkedin, Flame, Users, Award, MapPin } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Team() {
  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Users size={14} /> Team CosmicBanana
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Meet the Builders Behind NexCampus
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Undergraduate engineers, researchers, and product builders from JEMTEC, Greater Noida tackling institutional incubation disparity for the Smart India Hackathon.
          </p>
        </div>

        {/* Team Grid: 6 Team Members */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cosmicBananaTeam.map((member, i) => (
            <div
              key={i}
              className={`card-paper p-6 flex flex-col justify-between hover:border-[#F2A93B] transition-all text-center space-y-4 shadow-paper ${
                member.isLeader ? 'border-2 border-[#F2A93B] ring-2 ring-[#F2A93B]/20' : ''
              }`}
            >
              <div>
                {/* Leader badge */}
                {member.isLeader && (
                  <div className="flex justify-center mb-2">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F2A93B] text-[#14213D] text-[11px] font-bold uppercase tracking-wider shadow-sm">
                      <Award size={11} /> Team Leader
                    </span>
                  </div>
                )}
                <div className={`w-24 h-24 mx-auto rounded-2xl overflow-hidden mb-4 p-0.5 ${
                  member.isLeader
                    ? 'border-4 border-[#F2A93B] bg-gradient-to-tr from-[#F2A93B] to-[#F7F3EB]'
                    : 'border-2 border-[#F2A93B]/40 bg-gradient-to-tr from-[#F2A93B] to-[#F7F3EB]'
                }`}>
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover rounded-[14px]"
                  />
                </div>
                <h3 className="text-lg font-bold text-[#14213D] tracking-tight">
                  {member.name}
                </h3>
                <p className="text-xs text-[#B87515] font-semibold mt-0.5">
                  {member.role}
                </p>
                <div className="inline-flex items-center gap-1 text-[11px] text-slate-500 font-medium mt-1">
                  <MapPin size={11} />
                  <span>{member.college}</span>
                </div>
                <p className="text-xs text-slate-600 mt-3 leading-relaxed">
                  {member.bio}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E5DED2] flex items-center justify-center gap-4 text-slate-500">
                <a
                  href={member.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name}'s GitHub`}
                  className="hover:text-[#14213D] transition p-1.5 rounded-lg hover:bg-[#F7F3EB]"
                >
                  <Github size={18} />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name}'s LinkedIn`}
                  className="hover:text-[#B87515] transition p-1.5 rounded-lg hover:bg-[#F7F3EB]"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          ))}

          {/* Institutional Anchor Card */}
          <div className="card-warm p-6 flex flex-col justify-center items-center text-center space-y-3 border-2 border-dashed border-[#E5DED2]">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#E5DED2] flex items-center justify-center text-[#B87515] shadow-sm">
              <Award size={24} />
            </div>
            <h4 className="text-base font-bold text-[#14213D]">JEMTEC Campus Node</h4>
            <p className="text-xs text-slate-600 leading-relaxed max-w-xs">
              JIMS Engineering Management Technical Campus, Greater Noida. Affiliated to GGSIPU. Home of Team CosmicBanana.
            </p>
            <span className="badge-navy text-[11px]">Smart India Hackathon 2026</span>
          </div>
        </div>

        {/* College Accreditation Banner */}
        <div className="card-warm p-6 rounded-2xl text-center text-xs text-slate-600 space-y-1 border border-[#E5DED2]">
          <p className="text-[#14213D] font-bold text-sm">JEMTEC (JIMS Engineering Management Technical Campus), Greater Noida</p>
          <p>Affiliated to GGSIPU • Smart India Hackathon 2026 Higher Education & Campus Innovation Track</p>
        </div>
      </div>
    </Layout>
  );
}
