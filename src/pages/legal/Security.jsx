import React from 'react';
import { ShieldCheck, Lock, Key, Server, CheckCircle2, Flame } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Security() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <Lock size={14} /> Bank-Grade Protection
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Security & Escrow Safeguards
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            How NexCampus protects student invention data, prevents grant leakage, and secures institutional micro-funding transactions.
          </p>
        </div>

        <div className="card-paper p-8 sm:p-10 space-y-8 shadow-paper text-slate-700 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <Key size={18} className="text-[#B87515]" />
              Client-Side SHA-256 Origin Notarization
            </h2>
            <p>
              Invention documents are never saved to plain text or indexed without a cryptographic origin seal. We calculate a SHA-256 hash using the Web Cryptography API directly inside the student's browser. This guarantees that no server administrator or intermediary can alter the timestamp or content of an invention.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#2F7D5C]" />
              Milestone Escrow Grant Protection
            </h2>
            <p>
              Micro-seed grants pledged by alumni and local businesses do not disburse in unchecked lump sums. Funds are held in milestone escrow accounts. Tranches release strictly upon multi-signature approval between the student founder, the assigned technical mentor, and verified GitHub PR / bench video artifacts.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <Server size={18} className="text-[#14213D]" />
              Encrypted Rest & Transit Architecture
            </h2>
            <p>
              All telemetry, patent queries, and student records are encrypted using TLS 1.3 in transit and AES-256 at rest. Campus lab equipment passes use single-use HMAC tokens that expire automatically after the reserved session slot.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <CheckCircle2 size={18} className="text-[#2F7D5C]" />
              Role-Based Access Control (RBAC)
            </h2>
            <p>
              College administrators have access to aggregate incubation reports and lab scheduling metrics, but cannot alter or commandeer student venture ownership. Student inventors maintain strict access control over who views their technical schematics.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
