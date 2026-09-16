import React, { useState } from 'react';
import { Smartphone, Bell, Flame, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function ComingSoon() {
  const { addToast } = useStore();
  const [notifyEmail, setNotifyEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);

  const handleNotify = (e) => {
    e.preventDefault();
    if (!notifyEmail) return;
    setSignedUp(true);
    addToast(
      'Notification Saved!',
      `You will be the first to receive TestFlight / APK beta access for ${notifyEmail}.`,
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center space-y-10">
        <div className="space-y-4">
          <div className="badge-marigold">
            <Smartphone size={14} /> Upcoming Feature
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-[#14213D] tracking-tight">
            NexCampus Mobile App — Coming Soon
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            The full student founder studio right in your pocket. Check lab machine availability, respond to mentor tickets, and scan campus QR passes on iOS & Android.
          </p>
        </div>

        {/* Device Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          <div className="card-paper p-6 space-y-2 shadow-paper">
            <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center mx-auto">
              <Smartphone size={20} />
            </div>
            <h4 className="font-bold text-sm text-[#14213D]">Instant Mentor Pings</h4>
            <p className="text-xs text-slate-500">Push notifications the second an alumnus resolves your hardware circuit ticket.</p>
          </div>

          <div className="card-paper p-6 space-y-2 shadow-paper">
            <div className="w-10 h-10 rounded-xl bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center mx-auto">
              <Sparkles size={20} />
            </div>
            <h4 className="font-bold text-sm text-[#14213D]">Offline QR Passes</h4>
            <p className="text-xs text-slate-500">Tap your phone at campus CNC mills and 3D printers with zero cellular network needed.</p>
          </div>

          <div className="card-paper p-6 space-y-2 shadow-paper">
            <div className="w-10 h-10 rounded-xl bg-[#FEF6E9] text-[#B87515] flex items-center justify-center mx-auto">
              <Bell size={20} />
            </div>
            <h4 className="font-bold text-sm text-[#14213D]">Micro-Grant Alerts</h4>
            <p className="text-xs text-slate-500">Real-time alerts when milestone proofs pass and seed tranches hit your student account.</p>
          </div>
        </div>

        {/* Notification Opt-In */}
        <div className="card-paper p-8 border-2 border-[#F2A93B]/40 max-w-md mx-auto shadow-paper">
          {signedUp ? (
            <div className="space-y-2 py-2">
              <CheckCircle2 size={32} className="text-[#2F7D5C] mx-auto" />
              <h4 className="text-lg font-bold text-[#14213D]">You're on the Beta List!</h4>
              <p className="text-xs text-slate-600">
                We'll email <strong className="text-[#14213D]">{notifyEmail}</strong> as soon as TestFlight and Google Play beta builds open.
              </p>
            </div>
          ) : (
            <form onSubmit={handleNotify} className="space-y-3">
              <h4 className="font-bold text-sm text-[#14213D]">Get Notified for Beta Release</h4>
              <div className="flex gap-2">
                <input
                  type="email"
                  required
                  value={notifyEmail}
                  onChange={(e) => setNotifyEmail(e.target.value)}
                  placeholder="Enter your email..."
                  className="input-paper text-xs flex-1"
                />
                <button
                  type="submit"
                  className="btn-primary text-xs px-4 py-2 font-bold shrink-0"
                >
                  Notify Me
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
