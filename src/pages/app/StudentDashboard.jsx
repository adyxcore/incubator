import React, { useState } from 'react';
import { 
  Flame, Sparkles, CheckCircle2, Clock, 
  FileText, Upload, ExternalLink, QrCode, Cpu, AlertTriangle, 
  Send, MessageSquare, Play, HelpCircle, ChevronRight,
  ShieldAlert, Award, Calendar, RefreshCw, CheckSquare, Square,
  DollarSign, Users, Target
} from 'lucide-react';
import Layout from '../../components/Layout';
import useStore from '../../store/useStore';

export default function StudentDashboard() {
  const { 
    startups, activeStartupId, setActiveStartupId,
    ideaDraft, setIdeaDraft, processIdeaSubmission, isAnalyzing, analysisStep,
    notarizationReceipt, noveltyResult, activeRoadmap, toggleRoadmapItem,
    submitMilestoneProof, labEquipment, bookLabSlot, setSelectedQrBooking,
    tickets, createAsyncTicket, mentors, labBookings
  } = useStore();

  const activeVenture = startups.find(s => s.id === activeStartupId) || startups[0] || {};

  // Milestone Artifact Submission Form State
  const [prInput, setPrInput] = useState(activeVenture?.artifacts?.githubPr || '');
  const [videoInput, setVideoInput] = useState(activeVenture?.artifacts?.videoUrl || '');

  // Lab Booking Form State
  const [selectedEquipmentId, setSelectedEquipmentId] = useState(labEquipment[0]?.id || 'LAB-EQ-01');
  const [bookingDate, setBookingDate] = useState('Tomorrow');
  const [bookingSlot, setBookingSlot] = useState('14:00 - 17:00 IST');

  // Async Ticket Form State
  const [ticketBlocker, setTicketBlocker] = useState('');
  const [ticketCategory, setTicketCategory] = useState('Hardware / Prototyping');
  const [ticketMessage, setTicketMessage] = useState('');

  // Sample quick templates to populate wizard fast for judging
  const handleQuickTemplate = (type) => {
    if (type === 'agri') {
      setIdeaDraft({
        title: 'AgroSense LoRa Probes',
        sector: 'AgriTech / IoT',
        targetAudience: 'Smallholder sugarcane & onion farmers in Western UP',
        problem: 'Commercial NPK soil test kits cost >₹10,000, take 3 weeks for laboratory chemical assays, and lack regional language SMS telemetry.',
        solution: 'Ultra-low-cost (₹750 BOM) capacitive soil probes utilizing LoRaWAN mesh gateways to deliver moisture and NPK alerts in Hindi via WhatsApp/SMS.',
        secretSauce: 'Proprietary AC-excitation waveform preventing electrode galvanic corrosion; solar-assisted ambient thermal energy harvesting.',
        bom: 'ESP32-S3 microcontroller, LoRa SX1262 transceiver, gold-plated ENIG PCB capacitive trace electrodes, 3.7V LiFePO4 battery, 3D printed PETG weather casing.',
        fundingNeeded: 50000,
      });
    } else if (type === 'biomed') {
      setIdeaDraft({
        title: 'BioPatch Transdermal',
        sector: 'HealthTech / BioMEMS',
        targetAudience: 'Type-1 diabetic patients and endurance collegiate athletes',
        problem: 'Finger-prick blood draws cause callousing, poor compliance, and cannot provide continuous interstitial glucose rate-of-change velocity.',
        solution: 'Wearable 600µm biocompatible resin microneedle array with enzymatic bio-functionalization communicating continuously via BLE to an Android smartphone.',
        secretSauce: 'Direct laser micro-stereolithography on campus Formlabs 3D printer with immobilized glucose oxidase hydrogel matrix.',
        bom: 'Formlabs BioMed resin, BLE 5.2 Nordic nRF52840 SoC, coin-cell CR2032, flex-PCB substrate.',
        fundingNeeded: 50000,
      });
    } else if (type === 'clean') {
      setIdeaDraft({
        title: 'HydroWatt Vortex Harvester',
        sector: 'CleanTech / Hardware',
        targetAudience: 'Off-grid agricultural farms situated along canal irrigation canals',
        problem: 'Canal irrigation runoff carries vast unharvested kinetic energy, while solar systems stop producing during nighttime irrigation cycles.',
        solution: 'Submersible Savonius-style vortex hydrokinetic rotor generating 40W continuous baseline power for farm sensor fences.',
        secretSauce: 'Water-lubricated ceramic bearings and multi-fin shroud accelerating low-velocity water flow by 2.4x.',
        bom: 'CNC milled aluminium 6061 rotor hub, neodymium permanent magnet generator, MPPT charge controller, waterproof resin potting.',
        fundingNeeded: 50000,
      });
    }
  };

  const handleRunAnalysis = async (e) => {
    e.preventDefault();
    await processIdeaSubmission();
  };

  const handleArtifactSubmit = (e) => {
    e.preventDefault();
    submitMilestoneProof(activeVenture.id, 'm-02', {
      githubPr: prInput,
      videoUrl: videoInput,
    });
  };

  const handleBookLab = (e) => {
    e.preventDefault();
    bookLabSlot(selectedEquipmentId, {
      date: bookingDate,
      slot: bookingSlot,
      venture: activeVenture.name,
    });
  };

  const handleOpenTicket = (e) => {
    e.preventDefault();
    if (!ticketBlocker || !ticketMessage) return;
    createAsyncTicket({
      title: ticketBlocker,
      blockerType: ticketCategory,
      message: ticketMessage,
      venture: activeVenture.name,
      mentorId: activeVenture.mentorId || 1,
    });
    setTicketBlocker('');
    setTicketMessage('');
  };

  // Tranche math
  const t1 = activeVenture.tranches?.tranche1 || { amount: 15000, status: 'released' };
  const t2 = activeVenture.tranches?.tranche2 || { amount: 20000, status: 'in_review' };
  const t3 = activeVenture.tranches?.tranche3 || { amount: 15000, status: 'locked' };

  const totalGrant = activeVenture.target || 50000;
  const totalReleased = (t1.status === 'released' ? t1.amount : 0) +
                        (t2.status === 'released' ? t2.amount : 0) +
                        (t3.status === 'released' ? t3.amount : 0);
  const percentReleased = Math.round((totalReleased / totalGrant) * 100);

  // SVG Gauge Calculations
  const score = activeVenture.score || 86;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  // Kanban columns
  const kanbanStages = ["Idea", "Validation", "Prototype", "Mentorship", "Demo Day"];

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Header Banner */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-paper p-6 shadow-paper">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#2F7D5C] animate-ping" />
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#2F7D5C]">
                Student Founder Studio • Active Incubator Session
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#14213D] tracking-tight mt-1">
              {activeVenture.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {activeVenture.college} • Founder: <strong className="text-[#14213D]">{activeVenture.founder}</strong> • Micro-Incubator Node
            </p>
          </div>

          {/* Quick Venture Selector */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-semibold hidden sm:inline">Active Venture:</span>
            <select
              value={activeVenture.id}
              onChange={(e) => setActiveStartupId(Number(e.target.value) || e.target.value)}
              className="bg-white border border-[#E5DED2] text-xs text-[#14213D] rounded-lg px-3 py-2 focus:outline-none focus:border-[#F2A93B] font-semibold"
            >
              {startups.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.score}% Feasibility)
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* ── SECTION 1: IDEA SUBMISSION & SIMULATED AI VALIDATION ── */}
        <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E5DED2]">
            <div>
              <div className="badge-marigold mb-2">
                <Sparkles size={13} />
                AI Idea Validation Engine
              </div>
              <h2 className="text-xl font-bold text-[#14213D] tracking-tight">
                Submit Campus Invention for Real-Time Validation
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Enter your technical thesis. NexCampus AI simulates patent prior-art scanning, calculates feasibility, and synthesizes an actionable milestone roadmap.
              </p>
            </div>

            {/* Quick Demo Pre-fill Pills for Judges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500 font-bold">1-Click Judge Pre-fill:</span>
              <button
                type="button"
                onClick={() => handleQuickTemplate('agri')}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#E5DED2] bg-[#F7F3EB] hover:bg-[#FEF6E9] hover:border-[#F2A93B] text-[#14213D] font-semibold transition"
              >
                AgriTech IoT
              </button>
              <button
                type="button"
                onClick={() => handleQuickTemplate('biomed')}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#E5DED2] bg-[#F7F3EB] hover:bg-[#EDF7F2] hover:border-[#2F7D5C] text-[#14213D] font-semibold transition"
              >
                BioMEMS Patch
              </button>
              <button
                type="button"
                onClick={() => handleQuickTemplate('clean')}
                className="text-xs px-3 py-1.5 rounded-lg border border-[#E5DED2] bg-[#F7F3EB] hover:bg-[#FEF6E9] hover:border-[#F2A93B] text-[#14213D] font-semibold transition"
              >
                CleanTech Turbine
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleRunAnalysis} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Project Title & Category
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    value={ideaDraft.title}
                    onChange={(e) => setIdeaDraft({ title: e.target.value })}
                    placeholder="e.g. AgroSense LoRa Probes"
                    className="input-paper flex-1 text-xs"
                  />
                  <select
                    value={ideaDraft.sector}
                    onChange={(e) => setIdeaDraft({ sector: e.target.value })}
                    className="bg-white border border-[#E5DED2] text-xs text-[#14213D] rounded-lg px-3 py-2 font-semibold shrink-0"
                  >
                    <option>AgriTech / IoT</option>
                    <option>HealthTech / BioMEMS</option>
                    <option>CleanTech / Hardware</option>
                    <option>NeuroTech / AI</option>
                    <option>Campus Logistics / P2P</option>
                    <option>EdTech / Web3</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Target Audience / Customer Persona
                </label>
                <input
                  type="text"
                  required
                  value={ideaDraft.targetAudience}
                  onChange={(e) => setIdeaDraft({ targetAudience: e.target.value })}
                  placeholder="e.g. Smallholder sugarcane farmers in Western UP"
                  className="input-paper text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  The Problem (Why Existing Solutions Fail)
                </label>
                <textarea
                  rows={3}
                  required
                  value={ideaDraft.problem}
                  onChange={(e) => setIdeaDraft({ problem: e.target.value })}
                  placeholder="e.g. Commercial NPK kits cost >₹10k, take 3 weeks for laboratory chemical assays..."
                  className="input-paper text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Proposed Solution & Technical Secret Sauce
                </label>
                <textarea
                  rows={3}
                  required
                  value={ideaDraft.solution}
                  onChange={(e) => setIdeaDraft({ solution: e.target.value })}
                  placeholder="e.g. ₹750 sub-surface capacitive soil probe using LoRaWAN mesh and WhatsApp SMS advisory..."
                  className="input-paper text-xs resize-none"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <span className="text-xs text-slate-500 font-medium">
                SHA-256 client notarization guarantees 100% student IP ownership.
              </span>
              <button
                type="submit"
                disabled={isAnalyzing}
                className="btn-primary text-xs sm:text-sm px-6 py-2.5 font-bold shadow-marigold-glow flex items-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <RefreshCw size={15} className="animate-spin" />
                    <span>Analyzing Thesis & Prior Art...</span>
                  </>
                ) : (
                  <>
                    <Sparkles size={16} />
                    <span>Validate Idea with NexCampus AI</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Simulated Streaming Loading Animation */}
          {isAnalyzing && (
            <div className="card-warm p-6 rounded-2xl border border-[#E5DED2] space-y-4 animate-fade-in">
              <div className="flex items-center justify-between text-xs font-bold text-[#14213D]">
                <span>AI Feasibility & Patent Scan in Progress...</span>
                <span className="font-mono text-[#B87515]">Stage {analysisStep} of 4</span>
              </div>
              <div className="w-full bg-[#E5DED2] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#F2A93B] h-full transition-all duration-500"
                  style={{ width: `${(analysisStep / 4) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-semibold text-slate-600">
                <div className={analysisStep >= 1 ? "text-[#14213D] font-bold" : "opacity-40"}>
                  ✓ 1. Thesis Normalized
                </div>
                <div className={analysisStep >= 2 ? "text-[#14213D] font-bold" : "opacity-40"}>
                  ✓ 2. SHA-256 IP Notarized
                </div>
                <div className={analysisStep >= 3 ? "text-[#14213D] font-bold" : "opacity-40"}>
                  ✓ 3. Vector Patent Scan
                </div>
                <div className={analysisStep >= 4 ? "text-[#14213D] font-bold" : "opacity-40"}>
                  ✓ 4. Roadmap Synthesized
                </div>
              </div>
            </div>
          )}

          {/* AI Validation Report Card */}
          <div className="mt-6 pt-6 border-t border-[#E5DED2] bg-[#FBF8F2] p-6 rounded-2xl border border-[#E5DED2] space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Circular Score Gauge */}
                <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                  <svg className="w-20 h-20 transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="#E5DED2"
                      strokeWidth="6"
                      fill="transparent"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r={radius}
                      stroke="#2F7D5C"
                      strokeWidth="6"
                      strokeDasharray={circumference}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="round"
                      fill="transparent"
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="font-display font-extrabold text-lg text-[#14213D]">{score}%</span>
                    <span className="text-[8px] uppercase tracking-wider text-slate-500 font-bold">Feasibility</span>
                  </div>
                </div>

                <div>
                  <div className="badge-green mb-1">
                    <CheckCircle2 size={12} /> AI Clearance Granted
                  </div>
                  <h3 className="text-lg font-bold text-[#14213D]">
                    {activeVenture.name} — AI Validation Report
                  </h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">
                    Origin Hash: {activeVenture.hash ? activeVenture.hash.slice(0, 24) + '...' : '8fae39bf091e4b33...'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500 font-medium">Matched Mentor:</span>
                <span className="badge-navy text-xs font-bold">
                  {activeVenture.mentorName}
                </span>
              </div>
            </div>

            {/* Strengths & Risks Breakdown */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-paper p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#2F7D5C] flex items-center gap-1.5">
                  <CheckCircle2 size={15} /> Identified Feasibility Strengths
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {activeVenture.strengths?.map((str, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#2F7D5C] mt-1.5 shrink-0" />
                      <span>{str}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-paper p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#B87515] flex items-center gap-1.5">
                  <AlertTriangle size={15} /> Critical Risks & Failure Modes
                </h4>
                <ul className="space-y-2 text-xs text-slate-700">
                  {activeVenture.risks?.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#B87515] mt-1.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ── SECTION 2: KANBAN STAGE TRACKER ── */}
        <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="badge-marigold mb-1">
                <Flame size={12} /> Incubation Kanban Pipeline
              </div>
              <h2 className="text-xl font-bold text-[#14213D]">
                Campus Venture Progression Tracker
              </h2>
              <p className="text-xs text-slate-500">
                The 5 progressive stages: Idea → Validation → Prototype → Mentorship → Demo Day.
              </p>
            </div>
            <span className="text-xs font-bold text-[#2F7D5C] bg-[#EDF7F2] border border-[#B6DFC9] px-3 py-1.5 rounded-lg">
              Current Stage: {activeVenture.stage}
            </span>
          </div>

          {/* Kanban Board Grid */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {kanbanStages.map((stageName, stageIdx) => {
              const stageStartups = startups.filter(s => s.stage === stageName);
              const isCurrent = activeVenture.stage === stageName;

              return (
                <div
                  key={stageName}
                  className={`rounded-xl p-4 flex flex-col justify-between border transition-all ${
                    isCurrent
                      ? 'bg-[#FEF6E9]/50 border-[#F2A93B] shadow-sm'
                      : 'bg-[#F7F3EB] border-[#E5DED2]'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#E5DED2]">
                      <span className="text-xs font-bold text-[#14213D]">{stageName}</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white text-slate-600 border border-[#E5DED2]">
                        {stageStartups.length}
                      </span>
                    </div>

                    {/* Startup Cards inside this stage */}
                    <div className="space-y-2">
                      {stageStartups.map((s) => (
                        <div
                          key={s.id}
                          onClick={() => setActiveStartupId(s.id)}
                          className={`p-3 rounded-lg bg-white border cursor-pointer transition ${
                            s.id === activeVenture.id
                              ? 'border-[#14213D] shadow-sm ring-1 ring-[#14213D]'
                              : 'border-[#E5DED2] hover:border-slate-400'
                          }`}
                        >
                          <div className="flex items-center justify-between text-[11px] mb-1">
                            <span className="font-bold text-[#14213D] truncate">{s.name}</span>
                            <span className="font-mono text-[#2F7D5C] font-semibold">{s.score}%</span>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-2 leading-tight">
                            {s.tagline}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-3 mt-3 border-t border-[#E5DED2] text-[10px] font-semibold text-slate-400 uppercase">
                    Stage 0{stageIdx + 1}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── SECTION 3: FUNDING STATUS CARD & MILESTONE SUBMISSION ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Funding Status */}
          <div className="lg:col-span-2 card-paper p-6 sm:p-8 shadow-paper space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="badge-green mb-1">
                  <DollarSign size={12} /> Milestone Escrow Grants
                </div>
                <h3 className="text-xl font-bold text-[#14213D]">Seed Micro-Grant Funding Status</h3>
              </div>
              <div className="text-right">
                <span className="font-display text-2xl font-extrabold text-[#2F7D5C]">
                  ₹{totalReleased.toLocaleString()}
                </span>
                <span className="text-xs text-slate-500 block">
                  of ₹{totalGrant.toLocaleString()} unlocked ({percentReleased}%)
                </span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-[#E5DED2] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-[#2F7D5C] h-full transition-all duration-700"
                style={{ width: `${percentReleased}%` }}
              />
            </div>

            {/* 3 Tranches Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={`p-4 rounded-xl border ${t1.status === 'released' ? 'bg-[#EDF7F2] border-[#B6DFC9]' : 'bg-white border-[#E5DED2]'}`}>
                <div className="flex items-center justify-between text-xs mb-1 font-bold">
                  <span className="text-[#14213D]">Tranche 1 (30%)</span>
                  <span className={t1.status === 'released' ? 'text-[#2F7D5C]' : 'text-slate-500'}>
                    ₹{t1.amount.toLocaleString()}
                  </span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">Raw parts & sensor BOM procurement upon SHA-256 notarization.</p>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded mt-2 uppercase ${t1.status === 'released' ? 'bg-[#2F7D5C] text-white' : 'bg-slate-200 text-slate-700'}`}>
                  {t1.status === 'released' ? 'Released ✓' : t1.status}
                </span>
              </div>

              <div className={`p-4 rounded-xl border ${t2.status === 'released' ? 'bg-[#EDF7F2] border-[#B6DFC9]' : t2.status === 'in_review' ? 'bg-[#FEF6E9] border-[#F8CCA4]' : 'bg-white border-[#E5DED2]'}`}>
                <div className="flex items-center justify-between text-xs mb-1 font-bold">
                  <span className="text-[#14213D]">Tranche 2 (40%)</span>
                  <span className="text-[#B87515]">₹{t2.amount.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">Working prototype code PR merged & bench video verification.</p>
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded mt-2 uppercase ${t2.status === 'released' ? 'bg-[#2F7D5C] text-white' : 'bg-[#F2A93B] text-[#14213D]'}`}>
                  {t2.status === 'released' ? 'Released ✓' : 'In Review ⏳'}
                </span>
              </div>

              <div className="p-4 rounded-xl border bg-white border-[#E5DED2]">
                <div className="flex items-center justify-between text-xs mb-1 font-bold">
                  <span className="text-[#14213D]">Tranche 3 (30%)</span>
                  <span className="text-slate-500">₹{t3.amount.toLocaleString()}</span>
                </div>
                <p className="text-[11px] text-slate-600 mt-1">Customer pilot feedback & Demo Day investor readiness.</p>
                <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded mt-2 uppercase bg-slate-100 text-slate-600">
                  Locked 🔒
                </span>
              </div>
            </div>

            {/* Form to submit milestone proof */}
            <form onSubmit={handleArtifactSubmit} className="pt-4 border-t border-[#E5DED2] space-y-3">
              <h4 className="text-xs font-bold text-[#14213D]">Submit Milestone 2 Proof of Prototype:</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="url"
                  value={prInput}
                  onChange={(e) => setPrInput(e.target.value)}
                  placeholder="GitHub Pull Request (e.g. https://github.com/...)"
                  className="input-paper text-xs"
                />
                <input
                  type="url"
                  value={videoInput}
                  onChange={(e) => setVideoInput(e.target.value)}
                  placeholder="Unlisted YouTube Bench Video URL"
                  className="input-paper text-xs"
                />
              </div>
              <button
                type="submit"
                className="btn-growth text-xs px-5 py-2 font-bold"
              >
                Submit Proof for Tranche 2 Disbursement
              </button>
            </form>
          </div>

          {/* Matched Mentors List */}
          <div className="card-paper p-6 space-y-6 shadow-paper">
            <div>
              <div className="badge-marigold mb-1">
                <Users size={12} /> Async Blocker Desk
              </div>
              <h3 className="text-lg font-bold text-[#14213D]">Matched Alumni Mentors</h3>
              <p className="text-xs text-slate-500">Industry leaders assigned to your prototype.</p>
            </div>

            <div className="space-y-4">
              {mentors.slice(0, 3).map((m) => (
                <div key={m.id} className="p-3 rounded-xl bg-[#F7F3EB] border border-[#E5DED2] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img src={m.avatar} alt={m.name} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-bold text-[#14213D]">{m.name}</p>
                      <p className="text-[10px] text-slate-500 line-clamp-1">{m.domain}</p>
                      <span className="text-[9px] font-semibold text-[#2F7D5C]">SLA: {m.responseTime}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setTicketCategory(m.domain.split('&')[0]);
                      setTicketBlocker(`Question for ${m.name}`);
                    }}
                    className="btn-outline text-[10px] px-2.5 py-1 shrink-0 font-bold"
                  >
                    Ticket
                  </button>
                </div>
              ))}
            </div>

            {/* Quick Ticket Submission */}
            <form onSubmit={handleOpenTicket} className="pt-2 border-t border-[#E5DED2] space-y-2">
              <label className="block text-xs font-bold text-[#14213D]">Open Hardware/Code Blocker Ticket</label>
              <input
                type="text"
                required
                value={ticketBlocker}
                onChange={(e) => setTicketBlocker(e.target.value)}
                placeholder="Specific blocker: e.g. RF antenna impedance..."
                className="input-paper text-xs"
              />
              <textarea
                rows={2}
                required
                value={ticketMessage}
                onChange={(e) => setTicketMessage(e.target.value)}
                placeholder="Describe your failure mode or schematic bug..."
                className="input-paper text-xs resize-none"
              />
              <button
                type="submit"
                className="btn-navy w-full text-xs py-2 font-bold flex items-center justify-center gap-1.5"
              >
                <Send size={12} />
                <span>Send Async Blocker Ticket</span>
              </button>
            </form>
          </div>
        </div>

        {/* ── SECTION 4: ROADMAP CHECKLIST & LAB CLEARINGHOUSE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Roadmap Checklist */}
          <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="badge-marigold mb-1">
                  <CheckSquare size={12} /> Interactive Roadmap
                </div>
                <h3 className="text-lg font-bold text-[#14213D]">Incubation Milestones Checklist</h3>
              </div>
              <span className="text-xs text-slate-500 font-semibold">Click task to toggle</span>
            </div>

            <div className="space-y-6">
              {activeRoadmap.map((step) => (
                <div key={step.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#14213D]">{step.name}</h4>
                    <span className="text-[10px] font-semibold text-[#B87515] bg-[#FEF6E9] px-2 py-0.5 rounded border border-[#F8CCA4]">
                      {step.targetGrant}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {step.tasks.map((task, idx) => (
                      <div
                        key={idx}
                        onClick={() => toggleRoadmapItem(step.id, idx)}
                        className={`p-3 rounded-lg border text-xs flex items-center gap-3 cursor-pointer transition ${
                          task.completed
                            ? 'bg-[#EDF7F2] border-[#B6DFC9] text-[#2F7D5C]'
                            : 'bg-white border-[#E5DED2] text-slate-700 hover:bg-[#F7F3EB]'
                        }`}
                      >
                        {task.completed ? (
                          <CheckSquare size={16} className="text-[#2F7D5C] shrink-0" />
                        ) : (
                          <Square size={16} className="text-slate-400 shrink-0" />
                        )}
                        <span className={task.completed ? "line-through opacity-80" : "font-medium"}>
                          {task.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Lab Equipment Clearinghouse */}
          <div className="card-paper p-6 sm:p-8 shadow-paper space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="badge-navy mb-1">
                  <Cpu size={12} /> Campus Resource Grid
                </div>
                <h3 className="text-lg font-bold text-[#14213D]">Campus Lab Equipment Clearinghouse</h3>
              </div>
              <span className="text-xs text-[#2F7D5C] font-semibold">Free for Incubated Teams</span>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Treat locked departmental machinery as a shared cloud resource. Reserve time on Haas CNC mills, Stratasys 3D printers, and RF spectrum analyzers with digital QR passes.
            </p>

            <form onSubmit={handleBookLab} className="p-4 rounded-xl bg-[#F7F3EB] border border-[#E5DED2] space-y-3">
              <h4 className="text-xs font-bold text-[#14213D]">Reserve Workstation Slot:</h4>
              <div className="space-y-2">
                <select
                  value={selectedEquipmentId}
                  onChange={(e) => setSelectedEquipmentId(e.target.value)}
                  className="input-paper text-xs"
                >
                  {labEquipment.map((eq) => (
                    <option key={eq.id} value={eq.id}>
                      {eq.name} ({eq.category})
                    </option>
                  ))}
                </select>

                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="input-paper text-xs"
                  >
                    <option>Today</option>
                    <option>Tomorrow</option>
                    <option>Thursday</option>
                    <option>Friday</option>
                  </select>

                  <select
                    value={bookingSlot}
                    onChange={(e) => setBookingSlot(e.target.value)}
                    className="input-paper text-xs"
                  >
                    <option>10:00 - 13:00 IST</option>
                    <option>14:00 - 17:00 IST</option>
                    <option>17:30 - 19:30 IST</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="btn-navy w-full text-xs py-2.5 font-bold flex items-center justify-center gap-2"
              >
                <QrCode size={14} />
                <span>Generate Digital Lab Access Pass</span>
              </button>
            </form>

            {/* Active Bookings with QR */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#14213D]">Your Active Lab Passes:</h4>
              {labBookings.map((b) => (
                <div
                  key={b.id}
                  onClick={() => setSelectedQrBooking(b)}
                  className="p-3 rounded-lg bg-white border border-[#E5DED2] hover:border-[#F2A93B] cursor-pointer flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-bold text-[#14213D]">{b.equipmentName}</p>
                    <p className="text-[10px] text-slate-500">{b.date}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#B87515] font-bold">
                    <QrCode size={16} />
                    <span>View Pass</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
