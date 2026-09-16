import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Flame, MessageSquare } from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function Contact() {
  const { addToast } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [college, setCollege] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    addToast(
      'Message Dispatched!',
      `Thank you, ${name}. Team CosmicBanana will respond to ${email} within 1 business day.`,
      'success'
    );
  };

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="badge-marigold">
            <MessageSquare size={14} /> Get in Touch
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#14213D] tracking-tight">
            Contact Team NexCampus
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            Whether you are a student builder with a question, an alumnus eager to mentor, or a dean exploring college onboarding.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <div className="card-paper p-8 space-y-8 shadow-paper">
            <div className="space-y-3">
              <h3 className="text-xl font-bold text-[#14213D]">Campus Headquarters</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Incubation & Innovation Lab, JEMTEC (JIMS Engineering Management Technical Campus).
              </p>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#FEF6E9] text-[#B87515] flex items-center justify-center shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <p className="font-bold text-[#14213D]">Address</p>
                  <p className="text-slate-500">Knowledge Park III, Greater Noida, UP 201306</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="font-bold text-[#14213D]">Email Support</p>
                  <p className="text-slate-500">support@nexcampus.edu.in</p>
                  <p className="text-slate-500">cosmicbanana@jemtec.edu</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#F7F3EB] text-[#14213D] flex items-center justify-center shrink-0">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="font-bold text-[#14213D]">Incubation Helpline</p>
                  <p className="text-slate-500">+91 120 381 9000 (Mon–Fri 9am–6pm)</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E5DED2]">
              <span className="badge-navy text-[11px] font-mono">
                Smart India Hackathon 2026 Node
              </span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 card-paper p-8 sm:p-10 shadow-paper space-y-6">
            <h3 className="text-2xl font-bold text-[#14213D]">Send Us a Message</h3>

            {submitted ? (
              <div className="text-center py-10 space-y-3">
                <div className="w-14 h-14 rounded-full bg-[#EDF7F2] text-[#2F7D5C] flex items-center justify-center mx-auto border border-[#B6DFC9]">
                  <CheckCircle2 size={32} />
                </div>
                <h4 className="text-xl font-bold text-[#14213D]">Message Transmitted!</h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Thank you for reaching out. We have logged your query and assigned an incubation coordinator to follow up via <strong className="text-[#14213D]">{email}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="btn-outline text-xs px-4 py-2 font-semibold mt-2"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Priya Sharma"
                      className="input-paper text-xs"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. priya.s@jemtec.edu"
                      className="input-paper text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">College / Organization</label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="e.g. JEMTEC Greater Noida"
                    className="input-paper text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Message or Inquiry</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your campus startup idea or how your college would like to collaborate..."
                    className="input-paper text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary text-xs sm:text-sm px-6 py-3 font-bold shadow-marigold-glow flex items-center justify-center gap-2"
                >
                  <Send size={14} />
                  <span>Dispatch Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
