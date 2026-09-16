import React from 'react';
import { X, ShieldCheck, QrCode, Clock, MapPin, Cpu, CheckCircle2 } from 'lucide-react';
import useStore from '../store/useStore';

export default function QrModal() {
  const { selectedQrBooking, setSelectedQrBooking } = useStore();

  if (!selectedQrBooking) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#14213D]/70 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md bg-white border border-[#14213D]/10 p-6 rounded-2xl shadow-2xl">
        {/* Close Button */}
        <button
          onClick={() => setSelectedQrBooking(null)}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-[#14213D]/50 hover:text-[#14213D] hover:bg-[#FBF8F2] transition"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2F7D5C]/10 border border-[#2F7D5C]/30 text-[#2F7D5C] text-xs font-semibold mb-2">
            <ShieldCheck size={14} />
            GEN-S Cryptographic Lab Access Pass
          </div>
          <h3 className="text-lg font-bold text-[#14213D] tracking-tight font-display">
            {selectedQrBooking.equipmentName}
          </h3>
          <p className="text-xs text-[#14213D]/50 font-mono mt-0.5">
            Booking Ref: {selectedQrBooking.id}
          </p>
        </div>

        {/* Mock Digital QR Code Display */}
        <div className="p-4 bg-[#FBF8F2] rounded-xl border border-[#14213D]/10 flex flex-col items-center justify-center mb-5">
          <div className="p-3 bg-white rounded-lg shadow-sm border border-[#14213D]/10">
            {/* SVG Rendered Dynamic QR Code */}
            <svg width="150" height="150" viewBox="0 0 100 100" fill="#14213D">
              {/* Corner markers */}
              <rect x="5" y="5" width="26" height="26" fill="none" stroke="#14213D" strokeWidth="4" />
              <rect x="12" y="12" width="12" height="12" fill="#14213D" />
              <rect x="69" y="5" width="26" height="26" fill="none" stroke="#14213D" strokeWidth="4" />
              <rect x="76" y="12" width="12" height="12" fill="#14213D" />
              <rect x="5" y="69" width="26" height="26" fill="none" stroke="#14213D" strokeWidth="4" />
              <rect x="12" y="76" width="12" height="12" fill="#14213D" />

              {/* Data matrix pattern */}
              <rect x="36" y="8" width="5" height="5" />
              <rect x="45" y="15" width="6" height="6" />
              <rect x="55" y="10" width="5" height="5" />
              <rect x="35" y="25" width="7" height="7" />
              <rect x="48" y="32" width="6" height="6" />
              <rect x="60" y="28" width="5" height="5" />
              <rect x="10" y="40" width="6" height="6" />
              <rect x="22" y="48" width="7" height="7" />
              <rect x="38" y="44" width="8" height="8" />
              <rect x="52" y="48" width="6" height="6" />
              <rect x="68" y="42" width="7" height="7" />
              <rect x="80" y="48" width="6" height="6" />
              <rect x="35" y="60" width="7" height="7" />
              <rect x="50" y="65" width="6" height="6" />
              <rect x="62" y="62" width="7" height="7" />
              <rect x="75" y="72" width="6" height="6" />
              <rect x="85" y="80" width="5" height="5" />
              <rect x="40" y="78" width="6" height="6" />
              <rect x="54" y="82" width="7" height="7" />
            </svg>
          </div>

          <div className="mt-3 text-center">
            <span className="text-[11px] text-[#14213D]/50 block">Security Verification PIN:</span>
            <span className="font-mono text-xl font-bold tracking-widest text-[#F2A93B]">
              {selectedQrBooking.pin || '4819'}
            </span>
          </div>
        </div>

        {/* Pass Details */}
        <div className="space-y-2.5 text-xs text-[#14213D]/70 border-t border-[#14213D]/10 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-[#14213D]/50 flex items-center gap-1.5">
              <Clock size={13} className="text-[#F2A93B]" /> Time Window:
            </span>
            <span className="font-semibold text-[#14213D]">{selectedQrBooking.date} • {selectedQrBooking.slot}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#14213D]/50 flex items-center gap-1.5">
              <Cpu size={13} className="text-[#14213D]" /> Incubated Venture:
            </span>
            <span className="font-semibold text-[#14213D]">{selectedQrBooking.venture}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#14213D]/50 flex items-center gap-1.5">
              <MapPin size={13} className="text-[#2F7D5C]" /> Campus Location:
            </span>
            <span className="text-[#14213D]/70 text-right">Engineering Block B, JEMTEC</span>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-5 p-3 rounded-lg bg-[#2F7D5C]/5 border border-[#2F7D5C]/20 flex items-center gap-2">
          <CheckCircle2 size={16} className="text-[#2F7D5C] shrink-0" />
          <p className="text-[11px] text-[#14213D]/70">
            Scan at lab terminal or present to lab supervisor. Machine run time is automatically logged to your NAAC Criteria 3.2 portfolio.
          </p>
        </div>

        <button
          onClick={() => setSelectedQrBooking(null)}
          className="w-full mt-4 btn-navy text-xs py-2.5"
        >
          Done & Close Pass
        </button>
      </div>
    </div>
  );
}
