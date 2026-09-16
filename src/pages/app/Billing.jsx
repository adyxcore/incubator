import React, { useState } from 'react';
import { CreditCard, Download, CheckCircle2, ArrowRight, ShieldCheck, Flame, Building2 } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Billing() {
  const { addToast } = useStore();
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const invoices = [
    { id: "INV-2026-001", date: "Jan 10, 2026", amount: "₹49,999", plan: "NexCampus Growth Tier (Semester II)", status: "Paid" },
    { id: "INV-2025-042", date: "Aug 15, 2025", amount: "₹0", plan: "NexCampus Campus Pilot Tier (Semester I)", status: "Completed" },
  ];

  const handleDownloadInvoice = (id) => {
    addToast('Invoice Downloaded', `${id} PDF receipt saved.`, 'success');
  };

  const handleUpgrade = () => {
    setShowUpgradeModal(false);
    addToast('Subscription Upgraded', 'Your campus has been transitioned to Enterprise Consortium Tier.', 'success');
  };

  return (
    <Layout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="badge-marigold mb-1">
              <Building2 size={12} /> Institutional Billing
            </div>
            <h1 className="text-3xl font-extrabold text-[#14213D] tracking-tight">
              Campus Subscription & Invoices
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              JEMTEC Greater Noida • Innovation & Incubation Council Account
            </p>
          </div>
          <button
            onClick={() => setShowUpgradeModal(true)}
            className="btn-primary text-xs sm:text-sm px-5 py-2.5 font-bold shadow-marigold-glow"
          >
            Upgrade Institutional Tier
          </button>
        </div>

        {/* Current Plan Card */}
        <div className="card-paper p-6 sm:p-8 shadow-paper border border-[#E5DED2] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DED2]">
            <div>
              <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Active License</span>
              <h3 className="text-2xl font-bold text-[#14213D] mt-0.5">NexCampus Growth Plan</h3>
              <p className="text-xs text-slate-600 mt-1">Unlimited student founders • Full AI validation engine • NAAC Criteria 3.2 sync</p>
            </div>
            <div className="text-right">
              <span className="font-display text-3xl font-extrabold text-[#14213D]">₹49,999</span>
              <span className="text-xs text-slate-500 block">per academic semester</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="card-warm p-4 rounded-xl border border-[#E5DED2]">
              <span className="text-slate-500 block mb-1 font-semibold">Incubated Ventures</span>
              <span className="text-base font-bold text-[#14213D]">28 of Unlimited</span>
            </div>
            <div className="card-warm p-4 rounded-xl border border-[#E5DED2]">
              <span className="text-slate-500 block mb-1 font-semibold">Next Renewal Date</span>
              <span className="text-base font-bold text-[#14213D]">July 15, 2026</span>
            </div>
            <div className="card-warm p-4 rounded-xl border border-[#E5DED2]">
              <span className="text-slate-500 block mb-1 font-semibold">Payment Method</span>
              <span className="text-base font-bold text-[#14213D]">State Bank of India (ECS)</span>
            </div>
          </div>
        </div>

        {/* Invoice History Table */}
        <div className="card-paper p-6 sm:p-8 shadow-paper border border-[#E5DED2] space-y-4">
          <h3 className="text-xl font-bold text-[#14213D]">Billing History & Receipts</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-[#E5DED2] bg-[#F7F3EB]">
                  <th className="py-3 px-4 font-bold text-[#14213D]">Invoice ID</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Date</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Plan Details</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Amount</th>
                  <th className="py-3 px-4 font-bold text-[#14213D]">Status</th>
                  <th className="py-3 px-4 font-bold text-[#14213D] text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5DED2]">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-[#FBF8F2] transition">
                    <td className="py-3.5 px-4 font-mono font-bold text-[#14213D]">{inv.id}</td>
                    <td className="py-3.5 px-4 text-slate-600">{inv.date}</td>
                    <td className="py-3.5 px-4 font-medium text-slate-800">{inv.plan}</td>
                    <td className="py-3.5 px-4 font-bold text-[#14213D]">{inv.amount}</td>
                    <td className="py-3.5 px-4">
                      <span className="badge-green text-[10px] px-2 py-0.5">
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => handleDownloadInvoice(inv.id)}
                        className="btn-outline text-[11px] px-2.5 py-1 font-semibold inline-flex items-center gap-1"
                      >
                        <Download size={12} />
                        <span>PDF</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Upgrade Modal */}
        {showUpgradeModal && (
          <div className="fixed inset-0 z-50 bg-[#14213D]/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="card-paper p-8 max-w-lg w-full space-y-6 shadow-2xl border-2 border-[#F2A93B]">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-[#14213D]">Upgrade to Enterprise Consortium</h3>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="text-slate-400 hover:text-[#14213D] font-bold"
                >
                  ✕
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect multiple affiliated campuses under one centralized state university umbrella. Includes custom white-label branding and dedicated campus success managers.
              </p>
              <div className="card-warm p-4 rounded-xl border border-[#E5DED2] text-xs space-y-1">
                <p className="font-bold text-[#14213D]">Enterprise Consortium Plan</p>
                <p className="text-slate-600">Billed annually • Unlimited campuses • Custom SLA</p>
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleUpgrade}
                  className="btn-primary text-xs px-5 py-2.5 font-bold flex-1"
                >
                  Confirm Plan Upgrade
                </button>
                <button
                  onClick={() => setShowUpgradeModal(false)}
                  className="btn-outline text-xs px-4 py-2.5 font-semibold"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
