import React, { useState } from 'react';
import { Newspaper, Download, Flame, ExternalLink, CheckCircle2, Award } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Press() {
  const { addToast } = useStore();
  const [downloaded, setDownloaded] = useState(false);

  const pressItems = [
    {
      outlet: "YourStory",
      title: "How Team CosmicBanana is Democratizing College Incubation with NexCampus",
      date: "Feb 10, 2026",
      snippet: "NexCampus introduces an AI-guided micro-incubation operating system that replaces multi-crore physical facilities for non-metro engineering colleges.",
      category: "Feature Story"
    },
    {
      outlet: "Inc42",
      title: "The Rise of Micro-Incubation: Inside Tier-2 College Startup Hubs",
      date: "Jan 24, 2026",
      snippet: "By pairing client-side cryptographic IP notarization with async alumni tickets, NexCampus brings Ivy-league incubator capabilities to local colleges.",
      category: "Startup Ecosystem"
    },
    {
      outlet: "EdTech Review",
      title: "Aligning Campus Inventions with NAAC Criteria 3.2: The NexCampus Case Study",
      date: "Jan 12, 2026",
      snippet: "How JEMTEC streamlined student patent filings and hardware lab utilization into a one-click automated institutional accreditation report.",
      category: "Higher Ed Policy"
    }
  ];

  const handleDownloadKit = () => {
    setDownloaded(true);
    addToast(
      'Media Kit Download Initiated',
      'NexCampus Brand Assets, Press Release & Founder Bios (ZIP, 14MB) downloaded.',
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Newspaper size={14} /> News & Media
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus in the Press
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Coverage, editorial features, and press releases about our mission to democratize campus startup incubation across India.
          </p>

          <div className="pt-2">
            <button
              onClick={handleDownloadKit}
              className="btn-primary text-xs px-6 py-2.5 font-bold inline-flex items-center gap-2 shadow-marigold-glow"
            >
              <Download size={14} />
              <span>{downloaded ? "Media Kit Downloaded ✓" : "Download Official Media Kit (ZIP)"}</span>
            </button>
          </div>
        </div>

        {/* Press Mentions Grid */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-[#14213D]">Featured Coverage</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pressItems.map((item, idx) => (
              <div key={idx} className="card-paper p-6 flex flex-col justify-between space-y-4 shadow-paper hover:border-[#F2A93B] transition">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#B87515] bg-[#FEF6E9] border border-[#F8CCA4] px-2.5 py-0.5 rounded">
                      {item.outlet}
                    </span>
                    <span className="text-slate-400 font-mono text-[11px]">{item.date}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#14213D] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {item.snippet}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E5DED2] flex items-center justify-between text-xs font-semibold text-[#14213D]">
                  <span>{item.category}</span>
                  <ExternalLink size={14} className="text-slate-400" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Media Kit Quick Assets */}
        <div className="card-warm p-8 rounded-2xl border border-[#E5DED2] space-y-4">
          <h3 className="text-lg font-bold text-[#14213D]">Media Resources & Guidelines</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Journalists and campus reporters may freely use official NexCampus logos, founder headshots, and infographic assets. For press inquiries, email <span className="font-semibold text-[#14213D]">press@nexcampus.edu.in</span>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-white p-4 rounded-xl border border-[#E5DED2] text-center">
              <p className="font-bold text-xs text-[#14213D]">High-Res Logos</p>
              <p className="text-[11px] text-slate-500 mt-1">SVG, PNG on paper & navy backgrounds</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E5DED2] text-center">
              <p className="font-bold text-xs text-[#14213D]">Founder Headshots</p>
              <p className="text-[11px] text-slate-500 mt-1">CosmicBanana team photography</p>
            </div>
            <div className="bg-white p-4 rounded-xl border border-[#E5DED2] text-center">
              <p className="font-bold text-xs text-[#14213D]">One-Page Whitepaper</p>
              <p className="text-[11px] text-slate-500 mt-1">Micro-incubation architecture PDF</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
