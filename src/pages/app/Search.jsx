import React, { useState } from 'react';
import { Search as SearchIcon, Filter, ExternalLink, Flame, Sparkles, Cpu, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Search() {
  const { startups, mentors, labEquipment } = useStore();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredStartups = startups.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.tagline.toLowerCase().includes(query.toLowerCase()) ||
    s.sector.toLowerCase().includes(query.toLowerCase())
  );

  const filteredMentors = mentors.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.domain.toLowerCase().includes(query.toLowerCase()) ||
    m.expertise?.some(e => e.toLowerCase().includes(query.toLowerCase()))
  );

  const filteredEquipment = labEquipment.filter(eq =>
    eq.name.toLowerCase().includes(query.toLowerCase()) ||
    eq.category.toLowerCase().includes(query.toLowerCase()) ||
    eq.location.toLowerCase().includes(query.toLowerCase())
  );

  const totalResults =
    (activeCategory === 'all' || activeCategory === 'startups' ? filteredStartups.length : 0) +
    (activeCategory === 'all' || activeCategory === 'mentors' ? filteredMentors.length : 0) +
    (activeCategory === 'all' || activeCategory === 'equipment' ? filteredEquipment.length : 0);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Header & Search Input */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="badge-marigold">
            <SearchIcon size={14} /> Global Discovery
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#14213D] tracking-tight">
            Search Campus Startups, Mentors & Labs
          </h1>
          <div className="relative mt-4">
            <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by keyword, domain, or technology (e.g. LoRa, 3D printer, bio-patch)..."
              className="input-paper pl-11 py-3 text-sm rounded-xl shadow-paper"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {[
              { id: 'all', label: 'All Resources' },
              { id: 'startups', label: `Startups (${filteredStartups.length})` },
              { id: 'mentors', label: `Mentors (${filteredMentors.length})` },
              { id: 'equipment', label: `Lab Equipment (${filteredEquipment.length})` }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveCategory(tab.id)}
                className={`text-xs px-3.5 py-1.5 rounded-lg font-semibold transition ${
                  activeCategory === tab.id
                    ? 'bg-[#14213D] text-white shadow-sm'
                    : 'bg-white border border-[#E5DED2] text-slate-600 hover:bg-[#F7F3EB]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Results Stream */}
        <div className="space-y-8">
          {/* Startups */}
          {(activeCategory === 'all' || activeCategory === 'startups') && filteredStartups.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Sparkles size={14} className="text-[#B87515]" />
                Student Inventions ({filteredStartups.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredStartups.map((s) => (
                  <div key={s.id} className="card-paper p-5 space-y-3 shadow-paper hover:border-[#F2A93B] transition">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#B87515] bg-[#FEF6E9] px-2 py-0.5 rounded border border-[#F8CCA4]">
                        {s.sector}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#2F7D5C]">{s.score}% Feasibility</span>
                    </div>
                    <h4 className="text-base font-bold text-[#14213D]">{s.name}</h4>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{s.tagline}</p>
                    <div className="pt-2 border-t border-[#E5DED2] flex items-center justify-between text-xs">
                      <span className="text-slate-500">{s.college}</span>
                      <Link to="/dashboard/student" className="text-[#14213D] font-bold hover:underline flex items-center gap-1">
                        View <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mentors */}
          {(activeCategory === 'all' || activeCategory === 'mentors') && filteredMentors.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Users size={14} className="text-[#2F7D5C]" />
                Alumni Mentors ({filteredMentors.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMentors.map((m) => (
                  <div key={m.id} className="card-paper p-5 flex items-start gap-4 shadow-paper">
                    <img src={m.avatar} alt={m.name} className="w-12 h-12 rounded-xl object-cover border border-[#E5DED2]" />
                    <div className="flex-1 space-y-1">
                      <h4 className="text-sm font-bold text-[#14213D]">{m.name}</h4>
                      <p className="text-xs text-slate-500">{m.domain}</p>
                      <p className="text-xs text-slate-600 line-clamp-2">{m.bio}</p>
                      <div className="pt-2 flex flex-wrap gap-1">
                        {m.expertise?.map((e, idx) => (
                          <span key={idx} className="text-[10px] bg-[#F7F3EB] text-slate-600 px-2 py-0.5 rounded border border-[#E5DED2]">
                            {e}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lab Equipment */}
          {(activeCategory === 'all' || activeCategory === 'equipment') && filteredEquipment.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Cpu size={14} className="text-[#14213D]" />
                Campus Lab Workstations ({filteredEquipment.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {filteredEquipment.map((eq) => (
                  <div key={eq.id} className="card-paper p-5 space-y-2 shadow-paper">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{eq.category}</span>
                    <h4 className="text-sm font-bold text-[#14213D]">{eq.name}</h4>
                    <p className="text-xs text-slate-600">{eq.specs}</p>
                    <p className="text-[11px] text-[#2F7D5C] font-semibold">{eq.location}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {totalResults === 0 && (
            <div className="card-paper p-12 text-center text-slate-500 space-y-2">
              <SearchIcon size={32} className="mx-auto text-slate-300" />
              <p className="text-sm font-semibold text-[#14213D]">No matches found for "{query}"</p>
              <p className="text-xs">Try searching for generic terms like "IoT", "3D", "Dr. Alok", or "Sensors".</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
