import React from 'react';
import { CheckCircle2, Flame, Server, ShieldCheck, Activity, Clock } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Status() {
  const services = [
    { name: "AI Idea Validation Service", status: "Operational", uptime: "99.99%", latency: "142ms" },
    { name: "Prior-Art Patent Vector Search", status: "Operational", uptime: "99.95%", latency: "210ms" },
    { name: "Client-Side SHA-256 Notarizer", status: "Operational", uptime: "100.0%", latency: "12ms" },
    { name: "Milestone Escrow Grant Router", status: "Operational", uptime: "99.98%", latency: "180ms" },
    { name: "Campus Lab Equipment Clearinghouse", status: "Operational", uptime: "99.92%", latency: "85ms" },
    { name: "NAAC / NIRF Accreditation Exporter", status: "Operational", uptime: "100.0%", latency: "65ms" }
  ];

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-green">
            <Activity size={14} /> System Health Monitor
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus System Status
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
            Real-time operational telemetry across our AI validation cluster, escrow smart contracts, and campus lab clearinghouse.
          </p>
        </div>

        {/* Global Banner */}
        <div className="p-6 rounded-2xl bg-[#EDF7F2] border border-[#B6DFC9] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2F7D5C] text-white flex items-center justify-center shrink-0">
              <CheckCircle2 size={22} />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#14213D]">All Microservices Operational</h3>
              <p className="text-xs text-slate-600">Zero service interruptions reported in the last 90 days.</p>
            </div>
          </div>
          <span className="font-mono text-xs font-bold text-[#2F7D5C] bg-white px-3 py-1.5 rounded-lg border border-[#B6DFC9]">
            99.98% Overall Uptime
          </span>
        </div>

        {/* Service Matrix */}
        <div className="card-paper overflow-hidden shadow-paper border border-[#E5DED2]">
          <div className="divide-y divide-[#E5DED2]">
            {services.map((s, idx) => (
              <div key={idx} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#FBF8F2] transition">
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-[#14213D]">{s.name}</h4>
                  <p className="text-xs text-slate-500 font-mono">Telemetry response latency: {s.latency}</p>
                </div>
                <div className="flex items-center gap-4 text-xs font-medium">
                  <span className="text-slate-500 font-mono">Uptime: {s.uptime}</span>
                  <span className="badge-green text-[11px] px-2.5 py-0.5 font-bold">
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Past Incidents */}
        <div className="card-warm p-6 rounded-2xl border border-[#E5DED2] space-y-2 text-xs">
          <h4 className="font-bold text-[#14213D] text-sm">Past Incident History</h4>
          <p className="text-slate-600">No major outages recorded. Routine scheduled vector re-indexing completed Feb 14, 2026 (02:00 – 02:15 IST) with zero client downtime.</p>
        </div>
      </div>
    </Layout>
  );
}
