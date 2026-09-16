import { create } from 'zustand';
import { 
  startups as initialStartups, 
  mentors as initialMentors, 
  investors as initialInvestors,
  labEquipment as initialLabEquipment,
  blogPosts as initialBlogPosts,
  testimonials as initialTestimonials,
  faqs as initialFaqs,
  merch as initialMerch
} from '../data/seed';
import { calculateNoveltyScore } from '../utils/noveltyEngine';
import { generateNotarizationReceipt } from '../utils/crypto';

const useStore = create((set, get) => ({
  // ── Auth & Role Perspective ──────────────────────────────────────────────
  user: {
    name: 'Priya Sharma',
    email: 'priya.s@jemtec.edu',
    college: 'JEMTEC, Greater Noida',
    role: 'student', // 'student' | 'mentor' | 'admin' | 'investor'
    designation: 'Student Founder (3rd Year ECE)',
  },
  isAuthenticated: true,
  role: 'student',

  setRole: (role) => {
    let mockUser = { ...get().user, role };
    if (role === 'admin') {
      mockUser = {
        name: 'Dr. Vivek Saxena',
        email: 'v.saxena@jemtec.edu',
        college: 'JEMTEC, Greater Noida',
        designation: 'Director of Innovation & Incubation Council',
        role: 'admin',
      };
    } else if (role === 'mentor') {
      mockUser = {
        name: 'Dr. Alok Verma',
        email: 'alok.verma@csir-ceeri.res.in',
        college: 'IIT Roorkee Alum / CSIR-CEERI',
        designation: 'Principal Hardware Mentor',
        role: 'mentor',
      };
    } else if (role === 'investor') {
      mockUser = {
        name: 'Rajesh Sawhney',
        email: 'rajesh@campusseed.vc',
        college: 'CampusSeed Syndicate',
        designation: 'Managing Partner & Angel Investor',
        role: 'investor',
      };
    } else {
      mockUser = {
        name: 'Priya Sharma',
        email: 'priya.s@jemtec.edu',
        college: 'JEMTEC, Greater Noida',
        designation: 'Student Founder (3rd Year ECE)',
        role: 'student',
      };
    }
    set({ role, user: mockUser });
  },

  login: (role = 'student', credentials = {}) => {
    get().setRole(role);
    set({ isAuthenticated: true });
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      role: 'student',
    });
  },

  // ── Core Seed Collections ────────────────────────────────────────────────
  startups: initialStartups,
  activeStartupId: 1, // AgroSense by default
  mentors: initialMentors,
  investors: initialInvestors,
  labEquipment: initialLabEquipment,
  blogPosts: initialBlogPosts,
  testimonials: initialTestimonials,
  faqs: initialFaqs,
  merch: initialMerch,

  setActiveStartupId: (id) => set({ activeStartupId: id }),

  // ── Live Idea Ingestion & AI Idea Validation ─────────────────────────────
  ideaDraft: {
    title: '',
    sector: 'AgriTech / IoT',
    targetAudience: '',
    problem: '',
    solution: '',
    secretSauce: '',
    bom: '',
    fundingNeeded: 50000,
  },
  setIdeaDraft: (draft) => set((state) => ({ ideaDraft: { ...state.ideaDraft, ...draft } })),

  notarizationReceipt: null,
  noveltyResult: null,
  activeRoadmap: [
    {
      id: 'phase-1',
      name: 'Phase 1 — Prior-Art & BOM (Day 0–30)',
      targetGrant: '₹15,000 Tranche 1',
      tasks: [
        { desc: 'SHA-256 cryptographic notarization of pitch deck', completed: true },
        { desc: 'Bill of Materials (BOM) locked and admin-approved', completed: true },
        { desc: 'Campus lab workstation allocated via clearinghouse', completed: false },
      ],
    },
    {
      id: 'phase-2',
      name: 'Phase 2 — Prototype Build (Day 30–60)',
      targetGrant: '₹20,000 Tranche 2',
      tasks: [
        { desc: 'GitHub PR with firmware/schematics submitted', completed: false },
        { desc: '90-second bench test video recorded & uploaded', completed: false },
        { desc: 'Mentor technical review & approval received', completed: false },
      ],
    },
    {
      id: 'phase-3',
      name: 'Phase 3 — Pilot & Demo Day (Day 60–90)',
      targetGrant: '₹15,000 Tranche 3',
      tasks: [
        { desc: '15 real target-users onboarded for pilot run', completed: false },
        { desc: 'Mentor compliance sign-off filed', completed: false },
        { desc: 'NAAC Criteria 3.2 data point generated & submitted', completed: false },
        { desc: 'Demo Day pitch deck uploaded to GEN-S ledger', completed: false },
      ],
    },
  ],
  isAnalyzing: false,
  analysisStep: 0, // 0: idle, 1: Ingesting, 2: SHA Notarization, 3: Prior Art Scan, 4: Complete

  processIdeaSubmission: async (customDraft = null) => {
    const draft = customDraft || get().ideaDraft;
    set({ isAnalyzing: true, analysisStep: 1 });

    // Step 1: Client-side cryptographic SHA-256 notarization
    const receipt = await generateNotarizationReceipt(draft);
    set({ notarizationReceipt: receipt, analysisStep: 2 });

    // Step 2: Realistic latency & prior-art scan
    await new Promise((r) => setTimeout(r, 600));
    set({ analysisStep: 3 });

    const combinedText = `${draft.title} ${draft.problem} ${draft.solution} ${draft.secretSauce} ${draft.bom} ${draft.sector}`;
    const novelty = calculateNoveltyScore(combinedText);
    const titleStr = draft.title || 'New Campus Project';

    await new Promise((r) => setTimeout(r, 600));
    set({ analysisStep: 4 });

    // Build rich validated venture
    const lowerText = combinedText.toLowerCase();
    const strengths = [];
    const risks = [];
    const nextSteps = [];

    if (lowerText.includes('hardware') || lowerText.includes('sensor') || lowerText.includes('iot') || lowerText.includes('capacit') || lowerText.includes('chip') || lowerText.includes('lora')) {
      strengths.push("High barrier to entry with proprietary circuit design");
      strengths.push("Low unit BOM cost suitable for Indian market price points");
      risks.push("PCB manufacturing lead times and assembly calibration throughput");
      nextSteps.push("Reserve campus Haas Mini Mill / Oscilloscope for bench prototype");
    } else if (lowerText.includes('health') || lowerText.includes('needle') || lowerText.includes('bio') || lowerText.includes('medic')) {
      strengths.push("Compelling clinical and wellness use case with high gross margins");
      strengths.push("Novel micro-fabrication approach with minimal patent collision");
      risks.push("Medical biocompatibility approval and local ethics clearance timeline");
      nextSteps.push("Schedule biocompatible resin test on Formlabs 3D printer");
    } else {
      strengths.push("Strong direct-to-consumer viral distribution potential on campus");
      strengths.push("Low initial capital expenditure for software MVP deployment");
      risks.push("Platform retention requires dense local network effects");
      nextSteps.push("Deploy pilot with first 100 student hostel users");
    }

    strengths.push("Strong founder technical domain thesis with clear customer pain point");
    risks.push("Go-to-market distribution requires partnership with regional distributors");
    nextSteps.push("Submit Tranche 1 micro-seed grant request (₹15,000) for parts");

    const newVenture = {
      id: Date.now(),
      name: draft.title || 'Novel Campus Invention',
      tagline: draft.solution?.slice(0, 110) || 'Decentralized hardware innovation',
      founder: get().user?.name || 'Student Founder',
      college: get().user?.college || 'JEMTEC, Greater Noida',
      stage: 'Validation',
      sector: draft.sector || 'Hardware / IoT',
      score: novelty.score || 85,
      raised: 0,
      target: draft.fundingNeeded || 50000,
      mentorId: lowerText.includes('health') ? 2 : lowerText.includes('clean') ? 4 : 1,
      mentorName: lowerText.includes('health') ? "Nandini Swaminathan" : lowerText.includes('clean') ? "Dr. Shalini Rao" : "Dr. Alok Verma",
      hash: receipt.digest,
      notarizedAt: receipt.timestamp,
      description: draft.solution || draft.problem,
      strengths,
      risks,
      nextSteps,
      tags: [draft.sector?.split('/')[0]?.trim() || "Tech", "Student-Led", "SIH2026"],
      demoDate: "2026-03-28",
      equipmentUsed: ["FabLab Prototyping Bay"],
      tranches: {
        tranche1: { amount: 15000, status: "in_review", date: null },
        tranche2: { amount: 20000, status: "locked", date: null },
        tranche3: { amount: 15000, status: "locked", date: null },
      },
      artifacts: {
        githubPr: "",
        videoUrl: "",
        bomSheet: "",
      }
    };

    set((state) => ({
      startups: [newVenture, ...state.startups],
      activeStartupId: newVenture.id,
      noveltyResult: novelty,
      activeRoadmap: [
        {
          id: 'phase-1',
          name: `Phase 1 — Prior-Art & BOM (Day 0–30)`,
          targetGrant: '₹15,000 Tranche 1',
          tasks: [
            { desc: 'SHA-256 cryptographic notarization of pitch deck', completed: true },
            { desc: 'Bill of Materials (BOM) locked and admin-approved', completed: false },
            { desc: 'Campus lab workstation allocated via clearinghouse', completed: false },
          ],
        },
        {
          id: 'phase-2',
          name: 'Phase 2 — Prototype Build (Day 30–60)',
          targetGrant: '₹20,000 Tranche 2',
          tasks: [
            { desc: 'GitHub PR with firmware/schematics submitted', completed: false },
            { desc: '90-second bench test video recorded & uploaded', completed: false },
            { desc: 'Mentor technical review & approval received', completed: false },
          ],
        },
        {
          id: 'phase-3',
          name: 'Phase 3 — Pilot & Demo Day (Day 60–90)',
          targetGrant: '₹15,000 Tranche 3',
          tasks: [
            { desc: `${titleStr} pilot with 15 real target-users`, completed: false },
            { desc: 'Mentor compliance sign-off filed', completed: false },
            { desc: 'NAAC Criteria 3.2 data point submitted', completed: false },
            { desc: 'Demo Day pitch deck uploaded to GEN-S ledger', completed: false },
          ],
        },
      ],
      isAnalyzing: false,
    }));

    get().addToast(
      'AI Validation Complete',
      `"${newVenture.name}" achieved ${newVenture.score}% Feasibility Score. Roadmap & Mentor matched!`,
      'success'
    );
  },

  // ── Roadmap Task Interactive Toggle ──────────────────────────────────────
  toggleRoadmapItem: (stepId, taskIdx) => {
    set((state) => {
      const updatedRoadmap = state.activeRoadmap.map((step) => {
        if (step.id === stepId) {
          const updatedTasks = [...step.tasks];
          updatedTasks[taskIdx] = {
            ...updatedTasks[taskIdx],
            completed: !updatedTasks[taskIdx].completed,
          };
          return { ...step, tasks: updatedTasks };
        }
        return step;
      });
      return { activeRoadmap: updatedRoadmap };
    });
  },

  // ── Milestone Proof Submissions ──────────────────────────────────────────
  submitMilestoneProof: (ventureId, milestoneId, proofData) => {
    set((state) => {
      const updatedStartups = state.startups.map((s) => {
        if (s.id === ventureId) {
          return {
            ...s,
            stage: 'Prototype',
            raised: s.raised + 15000,
            tranches: {
              ...s.tranches,
              tranche1: { ...s.tranches.tranche1, status: 'released', date: new Date().toISOString().slice(0, 10) },
              tranche2: { ...s.tranches.tranche2, status: 'in_review' },
            },
            artifacts: {
              ...s.artifacts,
              ...proofData,
            }
          };
        }
        return s;
      });
      return { startups: updatedStartups };
    });

    get().addToast(
      'Milestone Proof Submitted',
      'GitHub PR & bench demo received. Tranche 1 (₹15,000) disbursed!',
      'success'
    );
  },

  releaseTranche: (ventureId, trancheKey) => {
    set((state) => {
      const updatedStartups = state.startups.map((s) => {
        if (s.id === ventureId) {
          const tranches = { ...s.tranches };
          const amount = tranches[trancheKey]?.amount || 20000;
          tranches[trancheKey] = {
            ...tranches[trancheKey],
            status: 'released',
            date: new Date().toISOString().slice(0, 10),
          };
          return {
            ...s,
            raised: s.raised + amount,
            tranches,
          };
        }
        return s;
      });
      return { startups: updatedStartups };
    });
    get().addToast('Tranche Disbursed', 'Micro-grant tranche released successfully.', 'success');
  },

  toggleEquipmentMaintenance: (eqId) => {
    set((state) => ({
      labEquipment: state.labEquipment.map((eq) =>
        eq.id === eqId
          ? {
              ...eq,
              maintenanceFlag: !eq.maintenanceFlag,
              status: !eq.maintenanceFlag ? 'Under Maintenance' : 'Available',
            }
          : eq
      ),
    }));
    get().addToast('Workstation Status Updated', 'Equipment maintenance flag toggled.', 'info');
  },

  // ── Lab Slot Bookings ────────────────────────────────────────────────────
  labBookings: [
    {
      id: "BK-9021",
      equipmentId: "LAB-EQ-01",
      equipmentName: "Stratasys F370 Industrial 3D Printer",
      date: "Today, 14:00 - 17:00 IST",
      status: "Confirmed",
      venture: "AgroSense",
      qrToken: "NEXCAMPUS-QR-9021-JEMTEC",
    }
  ],
  selectedQrBooking: null,
  setSelectedQrBooking: (booking) => set({ selectedQrBooking: booking }),

  bookLabSlot: (equipmentId, bookingInfo) => {
    const eq = get().labEquipment.find(e => e.id === equipmentId);
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      equipmentId,
      equipmentName: eq ? eq.name : 'Campus Lab Workstation',
      date: `${bookingInfo.date} • ${bookingInfo.slot}`,
      status: "Confirmed",
      venture: bookingInfo.venture || "Active Venture",
      qrToken: `NEXCAMPUS-QR-${Date.now()}-JEMTEC`,
    };

    set((state) => ({
      labBookings: [newBooking, ...state.labBookings],
      selectedQrBooking: newBooking,
    }));

    get().addToast(
      'Workstation Reserved',
      `Pass generated for ${newBooking.equipmentName}. Digital QR check-in ready!`,
      'success'
    );
  },

  // ── Async Mentorship Tickets ─────────────────────────────────────────────
  tickets: [
    {
      id: "TICK-101",
      venture: "AgroSense",
      title: "Antenna trace impedance matching on 868MHz PCB",
      blockerType: "Hardware / RF",
      status: "Resolved",
      mentor: "Dr. Alok Verma",
      submittedAt: "Yesterday",
      mentorReply: "Increase ground plane clearance around the meander antenna by 1.8mm. Also check matching capacitor C4 value (use 2.2pF Murata high-Q).",
      responseSla: "1m 45s",
    }
  ],

  createAsyncTicket: (ticketData) => {
    const mentorObj = get().mentors.find(m => m.id === ticketData.mentorId) || get().mentors[0];
    const newTicket = {
      id: `TICK-${Math.floor(100 + Math.random() * 900)}`,
      venture: ticketData.venture || "AgroSense",
      title: ticketData.title,
      blockerType: ticketData.blockerType || "Technical Blocker",
      status: "Pending Review",
      mentor: mentorObj.name,
      submittedAt: "Just now",
      mentorReply: null,
      responseSla: "< 3m SLA",
    };

    set((state) => ({
      tickets: [newTicket, ...state.tickets],
    }));

    get().addToast(
      'Ticket Dispatched',
      `Assigned to ${mentorObj.name}. Async SLA active.`,
      'info'
    );

    // Simulated quick mentor reply
    setTimeout(() => {
      set((state) => ({
        tickets: state.tickets.map(t => 
          t.id === newTicket.id 
            ? { 
                ...t, 
                status: "Resolved", 
                mentorReply: `Reviewed the schematic for ${newTicket.title}. The operational parameters look sound! For bench testing, connect a 50-ohm dummy load first. Approved for Tranche 2 verification.`,
                responseSla: "1m 12s" 
              } 
            : t
        )
      }));
      get().addToast(
        'Mentor Replied!',
        `${mentorObj.name} answered your blocker ticket.`,
        'success'
      );
    }, 4000);
  },

  // ── Merch & Demo Day Passes Cart ─────────────────────────────────────────
  cart: [
    {
      id: "m-1",
      name: "NexCampus Demo Day 2026 VIP Pass",
      price: 499,
      qty: 1,
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&auto=format&fit=crop&q=80"
    }
  ],

  addToCart: (item) => {
    set((state) => {
      const existing = state.cart.find((i) => i.id === item.id);
      if (existing) {
        return {
          cart: state.cart.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i)),
        };
      }
      return { cart: [...state.cart, { ...item, qty: 1 }] };
    });
    get().addToast('Added to Cart', `${item.name} added to your bag`, 'success');
  },

  updateCartQty: (id, delta) => {
    set((state) => ({
      cart: state.cart
        .map((item) => {
          if (item.id === id) {
            const newQty = item.qty + delta;
            return newQty > 0 ? { ...item, qty: newQty } : null;
          }
          return item;
        })
        .filter(Boolean),
    }));
  },

  removeFromCart: (id) => {
    set((state) => ({ cart: state.cart.filter((item) => item.id !== id) }));
  },

  clearCart: () => set({ cart: [] }),

  // ── Notifications / Toasts ───────────────────────────────────────────────
  toasts: [],
  addToast: (title, message, type = 'info') => {
    const id = Date.now();
    set((state) => ({
      toasts: [...state.toasts, { id, title, message, type }],
    }));
    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 4000);
  },
  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));

export default useStore;
