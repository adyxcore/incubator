import React from 'react';
import { ShieldCheck, Lock, FileText, CheckCircle2, Flame } from 'lucide-react';
import Layout from '../../components/Layout';

export default function Privacy() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <ShieldCheck size={14} /> Student IP First
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Privacy & Student IP Policy
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            How NexCampus guarantees student founder ownership, cryptographic proof of prior art, and zero data exploitation.
          </p>
        </div>

        <div className="card-paper p-8 sm:p-10 space-y-8 shadow-paper text-slate-700 text-sm leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <CheckCircle2 size={18} className="text-[#2F7D5C]" />
              1. 100% Student IP Ownership Guarantee
            </h2>
            <p>
              Unlike conventional university technology transfer offices that may claim institutional equity or patent assignments over undergraduate inventions, <strong>NexCampus is built on a founder-first thesis</strong>. Student founders retain 100% of the copyright, patent rights, and commercial equity of any concept submitted to the platform.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <Lock size={18} className="text-[#B87515]" />
              2. Cryptographic Proof of Prior Creation
            </h2>
            <p>
              When an idea is drafted, our client-side cryptographic engine calculates a SHA-256 hash digest locally on the student founder's device before central transmission. This timestamped certificate proves legal priority of invention in accordance with the Indian Patent Act 1970 and WIPO guidelines.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <FileText size={18} className="text-[#14213D]" />
              3. Mentor Non-Disclosure & Code of Conduct
            </h2>
            <p>
              All alumni, scientists, and angel syndicate members onboarded into NexCampus sign an automated digital Non-Disclosure & Anti-Circumvention agreement. Mentors may not duplicate, commercially exploit, or share technical schematics submitted through async tickets.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-[#14213D] flex items-center gap-2">
              <ShieldCheck size={18} className="text-[#2F7D5C]" />
              4. Institutional Data & NAAC Audits
            </h2>
            <p>
              Colleges receiving accreditation exports receive only aggregated and anonymized metadata (e.g., number of active hardware prototypes, lab hours logged, micro-grant amounts). Proprietary circuit designs, source code, and trade secrets are never disclosed to third-party ranking bodies.
            </p>
          </section>
        </div>
      </div>
    </Layout>
  );
}
