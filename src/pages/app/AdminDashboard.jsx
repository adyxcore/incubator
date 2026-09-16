import React, { useState } from 'react';
import { 
  Building2, TrendingUp, DollarSign, Cpu, CheckCircle2, AlertTriangle, 
  Download, ExternalLink, ShieldCheck, UserCheck, RefreshCw, Layers, 
  Clock, ArrowUpRight, Filter, ChevronRight, FileSpreadsheet, Eye, Play, Flame
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';
import { exportNAACCriteria3_2, exportAICTEIICAudit, exportNIRFInnovationSheet } from '../../utils/exportHelpers';

export default function AdminDashboard() {
  const { 
    startups, releaseTranche, labEquipment, toggleEquipmentMaintenance,
    user, addToast 
  } = useStore();

  const [selectedVentureForReview, setSelectedVentureForReview] = useState(startups[0]);
  const [filterStage, setFilterStage] = useState('All');

  // Compute telemetry
  const totalVentures = startups.length;
  const totalDisbursed = startups.reduce((acc, s) => acc + (s.raised || 0), 0);
  const totalPool = startups.reduce((acc, s) => acc + (s.target || 50000), 0);
  const avgFeasibility = Math.round(startups.reduce((acc, s) => acc + (s.score || 75), 0) / startups.length);
  const survivalRate = "70.2%";
  const labUtilization = "84.2%";

  // Filtered ventures for screening queue
  const screeningQueue = startups.filter(s => {
    if (filterStage === 'All') return true;
    return s.stage === filterStage;
  });

  // Handlers for accreditation downloads
  const handleExportNAAC = () => {
    const filename = exportNAACCriteria3_2(startups, user?.college || 'JEMTEC, Greater Noida');
    addToast('NAAC Criteria 3.2 Report Generated', `${filename} downloaded successfully. Formatted for NAAC Portal.`, 'success');
  };

  const handleExportAICTE = () => {
    const filename = exportAICTEIICAudit(startups, user?.college || 'JEMTEC, Greater Noida');
    addToast('AICTE IIC Audit File Generated', `${filename} downloaded. Ready for National Innovation Portal upload.`, 'success');
  };

  const handleExportNIRF = () => {
    const filename = exportNIRFInnovationSheet(startups, user?.college || 'JEMTEC, Greater Noida');
    addToast('NIRF Innovation Sheet Generated', `${filename} downloaded. Ready for MHRD submission.`, 'success');
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-paper p-6 shadow-paper">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F7D5C] animate-ping" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2F7D5C]">
                Institutional Admin Command Center
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight mt-1">
              Campus Micro-Incubation Control
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {user?.college || 'JEMTEC, Greater Noida'} • Director: <strong className="text-[#14213D]">{user?.name || 'Dr. Vivek Saxena'}</strong>
            </p>
          </div>

          {/* Accreditation Quick Export Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleExportNAAC}
              className="btn-outline text-xs py-2 px-3 flex items-center gap-1.5 font-bold"
            >
              <Download size={13} className="text-[#2F7D5C]" />
              <span>NAAC 3.2 (CSV)</span>
            </button>
            <button
              onClick={handleExportAICTE}
              className="btn-outline text-xs py-2 px-3 flex items-center gap-1.5 font-bold"
            >
              <Download size={13} className="text-[#B87515]" />
              <span>AICTE IIC (CSV)</span>
            </button>
            <button
              onClick={handleExportNIRF}
              className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 font-bold shadow-marigold-glow"
            >
              <Download size={13} />
              <span>NIRF Innovation Sheet</span>
            </button>
          </div>
        </div>

        {/* ── TELEMETRY ROW ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="card-paper p-5 shadow-paper">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>ACTIVE VENTURES</span>
              <Building2 size={16} className="text-[#B87515]" />
            </div>
            <div className="font-display text-3xl font-extrabold text-[#14213D]">
              {totalVentures} Teams
            </div>
            <div className="flex items-center gap-1.5 mt-2 text-xs text-[#2F7D5C] font-semibold">
              <TrendingUp size={13} /> +4 enrolled this cohort
            </div>
          </div>

          <div className="card-paper p-5 shadow-paper">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>EST. SURVIVAL RATE</span>
              <TrendingUp size={16} className="text-[#2F7D5C]" />
            </div>
            <div className="font-display text-3xl font-extrabold text-[#2F7D5C]">
              {survivalRate}
            </div>
            <div className="mt-2 text-xs text-slate-500">
              vs 50% unincubated campus baseline
            </div>
          </div>

          <div className="card-paper p-5 shadow-paper">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>CAPITAL DISBURSED</span>
              <DollarSign size={16} className="text-[#B87515]" />
            </div>
            <div className="font-display text-3xl font-extrabold text-[#14213D]">
              ₹{(totalDisbursed / 1000).toFixed(0)}k
            </div>
            <div className="mt-2 text-xs text-slate-500">
              of ₹{(totalPool / 1000).toFixed(0)}k Micro-Grant Pool
            </div>
          </div>

          <div className="card-paper p-5 shadow-paper">
            <div className="flex items-center justify-between text-xs font-bold text-slate-500 mb-1">
              <span>LAB UTILIZATION</span>
              <Cpu size={16} className="text-[#14213D]" />
            </div>
            <div className="font-display text-3xl font-extrabold text-[#14213D]">
              {labUtilization}
            </div>
            <div className="mt-2 text-xs text-slate-500">
              342 machine hours logged
            </div>
          </div>
        </div>

        {/* ── SECTION 1: ESCROW APPROVAL DESK (SIDE-BY-SIDE PROOF REVIEW) ── */}
        <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DED2]">
            <div>
              <div className="badge-green mb-1">
                <ShieldCheck size={12} />
                Programmatic Milestone Escrow
              </div>
              <h2 className="text-xl font-bold text-[#14213D]">
                Escrow Milestone Approval Desk
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Inspect student proof artifacts (GitHub PR code merges, bench test videos, BOM sheets) side-by-side with acceptance criteria before releasing capital.
              </p>
            </div>

            {/* Select Active Review Venture */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500 font-semibold">Reviewing:</span>
              <select
                value={selectedVentureForReview.id}
                onChange={(e) => {
                  const found = startups.find(s => s.id === (Number(e.target.value) || e.target.value));
                  if (found) setSelectedVentureForReview(found);
                }}
                className="bg-white border border-[#E5DED2] text-xs text-[#14213D] rounded-lg px-3 py-2 font-bold"
              >
                {startups.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.name} (Tranche 2: {s.tranches?.tranche2?.status || 'in_review'})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Side by side view */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: Venture details & acceptance criteria */}
            <div className="card-warm p-6 rounded-2xl border border-[#E5DED2] space-y-4">
              <div className="flex items-center justify-between">
                <span className="badge-marigold text-xs font-bold">
                  {selectedVentureForReview.sector}
                </span>
                <span className="font-mono text-xs font-bold text-[#2F7D5C]">
                  {selectedVentureForReview.score}% Feasibility
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#14213D]">{selectedVentureForReview.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Founder: {selectedVentureForReview.founder} • Mentor: {selectedVentureForReview.mentorName}
                </p>
              </div>

              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedVentureForReview.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-[#E5DED2] text-xs">
                <p className="font-bold text-[#14213D]">Tranche 2 Acceptance Criteria (₹20,000):</p>
                <div className="space-y-1.5 text-slate-600">
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#2F7D5C]" />
                    Functional firmware / CAD schematic committed to public repository.
                  </p>
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#2F7D5C]" />
                    Physical bench video showing working electrical or sensor waveform.
                  </p>
                  <p className="flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-[#2F7D5C]" />
                    Mentor async verification sign-off logged.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Submitted Artifacts & Action Buttons */}
            <div className="card-warm p-6 rounded-2xl border border-[#E5DED2] space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Submitted Verification Proof:
                </h4>

                <div className="p-3 bg-white rounded-xl border border-[#E5DED2] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#14213D]">GitHub Pull Request</span>
                    <span className="badge-green text-[10px]">Merged ✓</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 truncate">
                    {selectedVentureForReview.artifacts?.githubPr || "https://github.com/cosmicbanana-org/agro-sense/pull/4"}
                  </p>
                </div>

                <div className="p-3 bg-white rounded-xl border border-[#E5DED2] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-[#14213D]">Bench Demo Video</span>
                    <span className="badge-green text-[10px]">Verified 1080p ✓</span>
                  </div>
                  <p className="text-[11px] font-mono text-slate-500 truncate">
                    {selectedVentureForReview.artifacts?.videoUrl || "https://youtu.be/mock-bench-test-agrosense"}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E5DED2] flex items-center justify-end gap-3">
                <button
                  onClick={() => releaseTranche(selectedVentureForReview.id, 'tranche2')}
                  className="btn-growth text-xs px-5 py-2.5 font-bold shadow-sm"
                >
                  Approve & Release Tranche 2 (₹20,000)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 2: CAMPUS LAB MACHINES STATUS ── */}
        <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <div className="badge-marigold mb-1">
                <Cpu size={12} /> Campus Hardware Fleet
              </div>
              <h2 className="text-xl font-bold text-[#14213D]">Campus Lab Equipment Telemetry</h2>
            </div>
            <span className="text-xs text-slate-500 font-semibold">6 Workstations Managed</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {labEquipment.map((eq) => (
              <div key={eq.id} className="card-warm p-5 rounded-2xl border border-[#E5DED2] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-slate-500 font-bold">{eq.id}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${eq.maintenanceFlag ? 'bg-red-100 text-red-700' : 'badge-green'}`}>
                    {eq.status}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-[#14213D] line-clamp-1">{eq.name}</h4>
                <p className="text-xs text-slate-600 line-clamp-2">{eq.specs}</p>
                <div className="pt-2 border-t border-[#E5DED2] flex items-center justify-between text-xs">
                  <span className="text-slate-500 font-mono">Util: {eq.utilizationRate}</span>
                  <button
                    onClick={() => toggleEquipmentMaintenance(eq.id)}
                    className="text-[11px] font-bold text-[#B87515] hover:underline"
                  >
                    {eq.maintenanceFlag ? "Clear Maintenance" : "Flag Maintenance"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
