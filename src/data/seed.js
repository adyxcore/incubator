// ─── KINDLING SEED DATA ──────────────────────────────────────────────────────────
// Blueprint-grade seed data for Team CosmicBanana's NexCampus prototype (JEMTEC).

export const startups = [
  {
    id: 1,
    name: "AgroSense",
    tagline: "Ultra-low-cost IoT soil moisture & NPK probes with regional WhatsApp advisory for smallholders",
    founder: "Priya Sharma",
    college: "JEMTEC, Greater Noida",
    stage: "Prototype",
    sector: "AgriTech / IoT",
    score: 86,
    raised: 15000,
    target: 50000,
    mentorId: 1,
    mentorName: "Dr. Alok Verma",
    hash: "8fae39bf091e4b33a78c18de90209df9a706b83f4b46c607738f6504b209e99a",
    notarizedAt: "2026-01-14T10:30:00Z",
    description: "AgroSense develops ₹750 sub-surface capacitance probes measuring dielectric soil moisture and NPK conductivity without requiring cellular data. Relies on LoRaWAN mesh and SMS alerts in Hindi & Marathi.",
    strengths: ["BOM cost < ₹800 vs ₹12,000 imports", "No smartphone requirement for farmers", "Zero cellular SIM recurring capex"],
    risks: ["Electrode degradation in saline soils", "Assembly calibration throughput"],
    nextSteps: ["Machining probe enclosure on Haas Mini Mill", "Submitting Tranche 2 GitHub firmware verification"],
    tags: ["IoT", "Hardware", "AgriTech", "LoRa"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Haas Mini Mill CNC", "Keysight 4-Channel Oscilloscope"],
    tranches: {
      tranche1: { amount: 15000, status: "released", date: "2026-01-18" },
      tranche2: { amount: 20000, status: "in_review", date: "2026-02-10" },
      tranche3: { amount: 15000, status: "locked", date: null },
    },
    artifacts: {
      githubPr: "https://github.com/cosmicbanana-org/agro-sense/pull/4",
      videoUrl: "https://youtu.be/mock-bench-test-agrosense",
      bomSheet: "https://nexcampus.internal/docs/agrosense-bom-v2.pdf",
    }
  },
  {
    id: 2,
    name: "BioPatch Pulse",
    tagline: "Micro-needle array skin patch for continuous non-invasive lactate & glucose monitoring",
    founder: "Aarav Deshmukh",
    college: "COEP Technological University, Pune",
    stage: "Validation",
    sector: "HealthTech / BioMEMS",
    score: 92,
    raised: 15000,
    target: 50000,
    mentorId: 2,
    mentorName: "Nandini Swaminathan",
    hash: "3b90f421ac08ee65012e8b2b7fae29910d55e3ca1577e7f1230198de748c1092",
    notarizedAt: "2026-01-22T14:15:00Z",
    description: "BioPatch prints 600-micron biocompatible resin needles loaded with glucose oxidase enzymes, transmitting electrochemical current to an ultra-thin BLE patch for athletes and diabetic patients.",
    strengths: ["Painless dermal interstitial extraction", "High novelty score with no patent conflicts", "Formlabs 3D biocompatible resin workflow"],
    risks: ["Enzyme stability at 40°C ambient", "Ethics committee approval timeline"],
    nextSteps: ["Precision micro-fluidic testing", "Batch fabrication at campus cleanroom"],
    tags: ["BioTech", "Wearable", "HealthTech", "Resin 3D"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Formlabs Form 4 Resin 3D Printer"],
    tranches: {
      tranche1: { amount: 15000, status: "released", date: "2026-01-25" },
      tranche2: { amount: 20000, status: "in_review", date: null },
      tranche3: { amount: 15000, status: "locked", date: null },
    },
    artifacts: {
      githubPr: "https://github.com/cosmicbanana-org/biopatch/pull/2",
      videoUrl: "https://youtu.be/mock-biopatch-demo",
      bomSheet: "https://nexcampus.internal/docs/biopatch-cad-render.pdf",
    }
  },
  {
    id: 3,
    name: "CampusFlow",
    tagline: "Decentralized locker & campus errand exchange protocol with zero commission for student commuters",
    founder: "Rohan & Sneha",
    college: "JEMTEC, Greater Noida",
    stage: "Idea",
    sector: "Campus Logistics / P2P",
    score: 65,
    raised: 0,
    target: 50000,
    mentorId: 3,
    mentorName: "Kunal Mehra",
    hash: "6e09a34bc122049d949cbf1a7114da2e8b15ca91d32b5003310f823298ca4099",
    notarizedAt: "2026-02-01T09:00:00Z",
    description: "Peer-to-peer errand network where student commuters drop canteen parcels and books at dynamic OTP locker pods placed in campus libraries.",
    strengths: ["Dense captive user base", "Instant viral loop in hostels"],
    risks: ["Moderate prior-art overlap with US patent 10829110-B2", "Low unit economics without density"],
    nextSteps: ["Refine secret sauce to reduce patent overlap", "Re-run vector novelty scan"],
    tags: ["Marketplace", "Logistics", "Campus"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Stratasys F370 3D Printer"],
    tranches: {
      tranche1: { amount: 15000, status: "locked", date: null },
      tranche2: { amount: 20000, status: "locked", date: null },
      tranche3: { amount: 15000, status: "locked", date: null },
    },
    artifacts: {
      githubPr: "",
      videoUrl: "",
      bomSheet: "",
    }
  },
  {
    id: 4,
    name: "HydroWatt Harvester",
    tagline: "Vortex hydrokinetic micro-turbine generating 40W from canal irrigation runoff",
    founder: "Vikram Nair",
    college: "RVCE, Bangalore",
    stage: "Mentorship",
    sector: "CleanTech / Hardware",
    score: 80,
    raised: 35000,
    target: 50000,
    mentorId: 4,
    mentorName: "Dr. Shalini Rao",
    hash: "d4128f9a944bb028716bce39a488e100f2495b8d91012fa4e823c94017a0b361",
    notarizedAt: "2026-01-08T11:20:00Z",
    description: "Submersible Savonius-style hydrokinetic rotor with water-lubricated ceramic bearings powering off-grid perimeter sensor fencing for farms near canal spurs.",
    strengths: ["Continuous power vs intermittent solar", "Modular drop-in design for 1m wide channels"],
    risks: ["Silt abrasion on rotor blades", "High initial tooling cost"],
    nextSteps: ["Benchmarking electrical curve on Keysight Oscilloscope", "Final Tranche 3 field deployment"],
    tags: ["CleanTech", "Hardware", "Energy", "CNC"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Haas Mini Mill CNC", "Keysight 4-Channel Oscilloscope"],
    tranches: {
      tranche1: { amount: 15000, status: "released", date: "2026-01-12" },
      tranche2: { amount: 20000, status: "released", date: "2026-02-04" },
      tranche3: { amount: 15000, status: "in_review", date: null },
    },
    artifacts: {
      githubPr: "https://github.com/cosmicbanana-org/hydrowatt/pull/7",
      videoUrl: "https://youtu.be/mock-hydrowatt-flow",
      bomSheet: "https://nexcampus.internal/docs/hydrowatt-specs.pdf",
    }
  },
  {
    id: 5,
    name: "NeuroFocus Sound",
    tagline: "Real-time binaural EEG biofeedback headphones for ADHD & focused study",
    founder: "Ananya Iyer",
    college: "DTU, Delhi",
    stage: "Demo Day",
    sector: "NeuroTech / Edge AI",
    score: 90,
    raised: 50000,
    target: 50000,
    mentorId: 2,
    mentorName: "Nandini Swaminathan",
    hash: "1198fbc92389100fae41209b4412a884e91004128bb9910d55e3ca1577e7f123",
    notarizedAt: "2025-12-19T16:45:00Z",
    description: "Dry active forehead electrodes embedded in headband rim reading frontal theta/beta wave ratios to modulate pink-noise frequencies dynamically on an RP2040 chip.",
    strengths: ["Zero conductive gel needed", "Edge ML model with <15ms latency", "Completed all 3 escrow tranches"],
    risks: ["Skin contact impedance variation", "CE/FCC consumer compliance costs"],
    nextSteps: ["Presenting at NexCampus Demo Day to tier-1 seed investors"],
    tags: ["NeuroTech", "AI", "Audio", "Hardware"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Rohde & Schwarz RF Spectrum Analyzer", "Stratasys F370 3D Printer"],
    tranches: {
      tranche1: { amount: 15000, status: "released", date: "2025-12-22" },
      tranche2: { amount: 20000, status: "released", date: "2026-01-15" },
      tranche3: { amount: 15000, status: "released", date: "2026-02-18" },
    },
    artifacts: {
      githubPr: "https://github.com/cosmicbanana-org/neurofocus/pull/12",
      videoUrl: "https://youtu.be/mock-neurofocus-eeg",
      bomSheet: "https://nexcampus.internal/docs/neurofocus-whitepaper.pdf",
    }
  },
  {
    id: 6,
    name: "MicroCred Protocol",
    tagline: "Tamper-proof Git-commit micro-credentials for hackathon winners & lab apprentices",
    founder: "Karthik Raja",
    college: "JEMTEC, Greater Noida",
    stage: "Validation",
    sector: "EdTech / Web3",
    score: 58,
    raised: 15000,
    target: 50000,
    mentorId: 5,
    mentorName: "Devendra Patel",
    hash: "450912fa4e823c94017a0b3618fae39bf091e4b33a78c18de90209df9a706b83f",
    notarizedAt: "2026-01-29T18:00:00Z",
    description: "Issues cryptographically signed proof-of-work badges when students merge verified code in campus hackathons or log verifiable hours on CNC machines.",
    strengths: ["Direct recruiter pipeline", "Solves paper credential fraud"],
    risks: ["High overlap with existing ACM paper on Git credentials", "Requires NEP 2020 Academic Bank of Credits integration"],
    nextSteps: ["Address similarity flag from ACM-CS-2023-4412", "Add NEP 2020 API bridge"],
    tags: ["Credentials", "EdTech", "Web3", "Accreditation"],
    demoDate: "2026-03-28",
    equipmentUsed: ["Weller Solder & Rework Station"],
    tranches: {
      tranche1: { amount: 15000, status: "released", date: "2026-02-02" },
      tranche2: { amount: 20000, status: "in_review", date: null },
      tranche3: { amount: 15000, status: "locked", date: null },
    },
    artifacts: {
      githubPr: "https://github.com/cosmicbanana-org/microcred/pull/3",
      videoUrl: "https://youtu.be/mock-microcred-demo",
      bomSheet: "https://nexcampus.internal/docs/microcred-spec.pdf",
    }
  }
];

export const mentors = [
  {
    id: 1,
    name: "Dr. Alok Verma",
    role: "Principal Scientist & Ex-Director at CSIR-CEERI",
    domain: "Embedded Systems & IoT Hardware",
    college: "IIT Roorkee Alum",
    venturesMentored: 14,
    rating: 4.9,
    responseTime: "< 2 mins (Async)",
    available: true,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    bio: "30+ years in RF circuit design and embedded microcontrollers. Mentored 40+ hardware startups from Tier-2 colleges to commercial licensing.",
    expertise: ["LoRa / BLE", "Antenna Impedance", "BOM Optimization", "Patent Strategy"]
  },
  {
    id: 2,
    name: "Nandini Swaminathan",
    role: "VP of Product at Medtronic India",
    domain: "Biomedical Devices & Wearables",
    college: "BITS Pilani Alum",
    venturesMentored: 9,
    rating: 5.0,
    responseTime: "< 5 mins (Async)",
    available: true,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80",
    bio: "Specializes in medical device ISO 13485 regulations, biocompatibility clearances, and turning lab bench prototypes into clinical trial pilots.",
    expertise: ["BioMEMS", "ISO 13485", "Clinical Trials", "Micro-needles"]
  },
  {
    id: 3,
    name: "Kunal Mehra",
    role: "Founder at LogiFleet (Acquired) & Angel Investor",
    domain: "Hyperlocal Logistics & Unit Economics",
    college: "COEP Alum",
    venturesMentored: 21,
    rating: 4.8,
    responseTime: "< 3 mins (Async)",
    available: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    bio: "Scaled B2B logistics across 18 Indian cities. Helps student founders ruthlessly audit CAC, LTV, and ditch unviable marketplace models.",
    expertise: ["Marketplace Economics", "Fleet Routing", "Cold-Start Growth", "Seed Pitching"]
  },
  {
    id: 4,
    name: "Dr. Shalini Rao",
    role: "Head of Renewable Energy Incubator",
    domain: "CleanTech & Fluid Dynamics",
    college: "IIT Bombay Alum",
    venturesMentored: 12,
    rating: 4.9,
    responseTime: "< 4 mins (Async)",
    available: true,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    bio: "Expertise in hydrokinetic turbine fluid dynamics, composite blade manufacturing, and government MNRE/NABARD grants for rural energy.",
    expertise: ["Hydrokinetic Rotors", "CFD Simulation", "Grant Applications", "CNC Machining"]
  },
  {
    id: 5,
    name: "Devendra Patel",
    role: "Principal Architect at Polygon Labs",
    domain: "Distributed Ledgers & Protocol Design",
    college: "JEMTEC Alum",
    venturesMentored: 17,
    rating: 4.9,
    responseTime: "< 2 mins (Async)",
    available: true,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    bio: "Built high-throughput decentralized credential protocols. Passionate about empowering engineering students from non-elite colleges with real Web3 infrastructure.",
    expertise: ["Smart Contracts", "Cryptographic Signatures", "Zero-Knowledge", "NEP 2020 ABC"]
  }
];

export const investors = [
  {
    id: 1,
    name: "Rajesh Sawhney",
    firm: "CampusSeed Syndicate",
    role: "Managing Partner",
    focus: "Early Stage Tech, IoT & AgriTech",
    ticketSize: "₹5L – ₹25L Pre-Seed",
    investments: 34,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80",
    bio: "Backing collegiate deep-tech and hardware founders across India. Passionate about bringing micro-capital to non-metro campuses."
  },
  {
    id: 2,
    name: "Meenakshi Sundaram",
    firm: "Blume Founders Fund (Angel)",
    role: "Angel Investor & VP Eng",
    focus: "HealthTech, BioMEMS & Edge AI",
    ticketSize: "₹10L – ₹50L Seed",
    investments: 19,
    avatar: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=150&auto=format&fit=crop&q=80",
    bio: "Former med-device founder turned angel. Helping student researchers take lab patents to clinical trials and regulatory clearance."
  },
  {
    id: 3,
    name: "Siddharth Rao",
    firm: "JEMTEC Alumni Angel Network",
    role: "Syndicate Lead",
    focus: "Consumer, Hardware & SaaS",
    ticketSize: "₹2L – ₹10L Micro-Grants",
    investments: 28,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    bio: "Connecting successful alumni capital with ambitious junior engineering teams to eliminate the college funding gap."
  }
];

export const labEquipment = [
  {
    id: "LAB-EQ-01",
    name: "Stratasys F370 Industrial 3D Printer",
    category: "Additive Manufacturing",
    specs: "355 x 254 x 355 mm build volume, PLA/ABS/TPU, 0.127mm precision",
    location: "FabLab Alpha, Engineering Block B, JEMTEC",
    hourlyRate: "Free for Incubated Teams (NexCampus campus network)",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "88%",
    nextAvailableSlot: "Today, 14:00 - 17:00",
    supervisor: "Er. Ramesh Gupta",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LAB-EQ-02",
    name: "Haas Mini Mill 3-Axis CNC",
    category: "Precision Machining",
    specs: "406 x 305 x 254 mm XYZ travels, 6000 RPM spindle, 10-pocket tool changer",
    location: "Mechanical Prototyping Bay 2, JEMTEC",
    hourlyRate: "Free for Incubated Teams",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "92%",
    nextAvailableSlot: "Tomorrow, 10:00 - 13:00",
    supervisor: "Prof. S. K. Nair",
    image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LAB-EQ-03",
    name: "Keysight InfiniiVision 4-Channel 1GHz Oscilloscope",
    category: "Electronics Bench",
    specs: "5 GSa/s sample rate, hardware serial decode, Bode plot generator",
    location: "VLSI & Embedded Systems Hub, Room 304",
    hourlyRate: "Free for Incubated Teams",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "76%",
    nextAvailableSlot: "Today, 16:30 - 18:30",
    supervisor: "Dr. Alok Verma",
    image: "https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LAB-EQ-04",
    name: "Rohde & Schwarz FSV3030 RF Spectrum Analyzer",
    category: "RF & Wireless Telematics",
    specs: "10 Hz to 30 GHz frequency range, 160 MHz analysis bandwidth",
    location: "Advanced Microwave & Antenna Research Lab",
    hourlyRate: "Free for Incubated Teams",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "81%",
    nextAvailableSlot: "Tomorrow, 14:00 - 16:00",
    supervisor: "Dr. K. Venkatesh",
    image: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LAB-EQ-05",
    name: "Formlabs Form 4 Biocompatible Resin 3D Printer",
    category: "Micro-Precision Polymers",
    specs: "50-micron laser spot, BioMed Amber and Clear medical grade resins",
    location: "Biotechnology & Nano-Materials Cell",
    hourlyRate: "Free for Incubated Teams",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "74%",
    nextAvailableSlot: "Thursday, 11:00 - 15:00",
    supervisor: "Dr. Sunita Sen",
    image: "https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "LAB-EQ-06",
    name: "Weller WXsmart Multi-Channel Micro-Soldering Station",
    category: "PCB Assembly & Rework",
    specs: "Active heating tips, ESD safe, nitrogen inerting kit, digital thermal profile logging",
    location: "Hardware Incubation Workshop Room 108",
    hourlyRate: "Free for Incubated Teams",
    status: "Available",
    maintenanceFlag: false,
    utilizationRate: "69%",
    nextAvailableSlot: "Today, 15:00 - 18:00",
    supervisor: "Er. Ramesh Gupta",
    image: "https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=600&auto=format&fit=crop&q=80"
  }
];

export const blogPosts = [
  {
    slug: "why-student-ideas-die-in-the-whatsapp-group",
    title: "Why Most Campus Ideas Die in the WhatsApp Group: The Micro-Incubation Solution",
    excerpt: "Every semester thousands of brilliant hackathon pitches evaporate into group chat history. Here is how structured micro-incubation keeps student sparks alive.",
    author: "CosmicBanana Research",
    date: "Feb 18, 2026",
    readTime: "5 min read",
    tags: ["Micro-Incubation", "Higher Ed", "College Startups"],
    content: `Walk into any engineering college in India and you'll find students passionately discussing startup ideas over hostel tea or in late-night WhatsApp threads. They talk about drone delivery for farm fertilizers, AI tutoring for rural schools, or low-cost bio-sensors.

Yet by the following semester, 95% of these ideas have quietly vanished.

Why?
1. The Bureaucracy Wall: Applying for traditional campus incubation requires 30-page dossiers, faculty committee approvals, and registered company paperwork before writing a single line of code.
2. Micro-Capital Void: Teams need just ₹10,000 to buy sensors or cloud tokens. Without it, development stalls within 60 days.
3. Mentorship Disconnect: Academic faculty rarely have startup or patent expertise, while industry alumni have no lightweight async channel to advise students.

NexCampus solves this with a lightweight micro-incubation framework: AI immediately evaluates feasibility, verified alumni provide async advice on specific blockers, and micro-grants release as prototypes hit milestones.`
  },
  {
    slug: "ai-validation-engine-how-it-works",
    title: "How NexCampus AI Evaluates Student Inventions Before They Build",
    excerpt: "Moving past generic chatbot praise to deterministic prior-art clearance, market viability scoring, and technical roadmaps.",
    author: "Ananya & Arpit",
    date: "Feb 04, 2026",
    readTime: "6 min read",
    tags: ["AI Validation", "Patent Search", "Novelty Scoring"],
    content: `When a student asks a generic LLM 'Is my IoT soil sensor a good startup idea?', the model almost always replies with enthusiastic generalities. It doesn't check whether 400 identical patents already exist in the Indian Patent Office, or if the bill of materials will cost 10x what Indian farmers can afford.

NexCampus takes a structured approach:
1. Claim Decomposition: We break down the student's problem thesis, BOM components, and operational claims.
2. Vector Prior-Art Scans: We cross-reference claims against patent and academic publication vector embeddings.
3. Feasibility & Risk Index: We calculate an objective 0-100% Feasibility Score, surfacing specific technical failure points (e.g. electrode corrosion in saline soil) and regulatory requirements before capital is disbursed.`
  },
  {
    slug: "the-campus-micro-seed-model",
    title: "Ending the Capex Barrier: How Colleges Can Run Micro-Incubators on a Shoestring",
    excerpt: "You don't need a ₹5 Crore physical building to incubate world-class student startups. A digital framework and campus makerspace sharing is all it takes.",
    author: "Prof. S. K. Nair & CosmicBanana",
    date: "Jan 20, 2026",
    readTime: "4 min read",
    tags: ["Campus Ecosystem", "NAAC Criteria 3.2", "Micro-Grants"],
    content: `Elite institutions like IITs and NITs spend crores constructing multi-story physical incubators. For the 95% of colleges across Tier-2 and Tier-3 cities, this capital expenditure is out of reach.

NexCampus proves that the modern campus incubator is software, not real estate:
- Existing lab equipment (CNC mills, 3D printers, oscilloscopes) that normally sits idle after 2 PM is pooled into an on-demand clearinghouse.
- Alumni and local businesses pledge small seed micro-grants (₹15k to ₹50k) that disburse in tranches against working code and bench test videos.
- Every student venture and lab hour automatically generates accreditation credits for NAAC Criteria 3.2 and NIRF Innovation rankings.`
  }
];

export const cosmicBananaTeam = [
  {
    name: "Aditya",
    role: "Team Leader & Product Architect",
    college: "JEMTEC",
    isLeader: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=250&auto=format&fit=crop&q=80",
    bio: "Leads the CosmicBanana team vision, product roadmap, and campus integrations for NexCampus. Drives milestone planning and investor relations.",
    github: "https://github.com/aditya-jemtec",
    linkedin: "https://linkedin.com/in/aditya-cosmicbanana"
  },
  {
    name: "Arpit",
    role: "Full-Stack Architect",
    college: "JEMTEC",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=250&auto=format&fit=crop&q=80",
    bio: "Leads technical architecture, cryptographic verification engines, and campus integration workflows for NexCampus.",
    github: "https://github.com/arpit-jemtec",
    linkedin: "https://linkedin.com/in/arpit-cosmicbanana"
  },
  {
    name: "Ananya",
    role: "AI Systems & ML Lead",
    college: "JEMTEC",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80",
    bio: "Engineers the AI Idea Validation pipeline, semantic novelty scoring, and automated risk analysis modules.",
    github: "https://github.com/ananya-jemtec",
    linkedin: "https://linkedin.com/in/ananya-cosmicbanana"
  },
  {
    name: "Pranjali",
    role: "Frontend & UX Designer",
    college: "JEMTEC",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=250&auto=format&fit=crop&q=80",
    bio: "Crafted the NexCampus paper & ink design system, interactive founder studios, and responsive role dashboards.",
    github: "https://github.com/pranjali-jemtec",
    linkedin: "https://linkedin.com/in/pranjali-cosmicbanana"
  },
  {
    name: "Krishna",
    role: "Backend & Operations Lead",
    college: "JEMTEC",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=250&auto=format&fit=crop&q=80",
    bio: "Coordinates alumni mentor networks, micro-grant pledge flows, and institutional NAAC/NIRF compliance mapping.",
    github: "https://github.com/krishna-jemtec",
    linkedin: "https://linkedin.com/in/krishna-cosmicbanana"
  },
  {
    name: "Rimjhim",
    role: "Research & Accreditation Analyst",
    college: "JEMTEC",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=250&auto=format&fit=crop&q=80",
    bio: "Handles NAAC, AICTE-IIC and NIRF compliance research, campus outreach strategy, and pitch deck storytelling.",
    github: "https://github.com/rimjhim-jemtec",
    linkedin: "https://linkedin.com/in/rimjhim-cosmicbanana"
  }
];

export const testimonials = [
  {
    id: 1,
    quote: "NexCampus gave AgroSense our very first ₹15,000 micro-grant within 4 days of AI idea validation. Our LoRa soil probe is now deployed on 14 farms in Western UP.",
    name: "Priya Sharma",
    role: "Student Founder, AgroSense",
    college: "JEMTEC, Greater Noida",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    quote: "As an alumnus, I don't have time for weekly 1-hour Zoom committee calls. NexCampus's async ticket desk lets me solve specific RF antenna blockers for student teams in 3 minutes during my morning coffee.",
    name: "Dr. Alok Verma",
    role: "Principal Hardware Mentor & Ex-CSIR",
    college: "IIT Roorkee Alum",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    quote: "NexCampus transformed our campus research ecosystem. We spent zero capital on new buildings, yet our student ventures jumped from 3 to 28, and our NAAC Criteria 3.2 audit was ready with one click.",
    name: "Dr. Vivek Saxena",
    role: "Dean of Research & IIC Head",
    college: "JEMTEC, Greater Noida",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  }
];

export const faqs = [
  {
    question: "Is NexCampus free for student founders?",
    answer: "Yes, 100% free forever for students. Colleges or institutional sponsors license NexCampus to run their campus micro-incubator. Students pay nothing for AI idea validation, mentor matches, or receiving micro-seed grants."
  },
  {
    question: "Do I need a registered company (Pvt Ltd / LLP) to submit an idea?",
    answer: "No. NexCampus is explicitly designed for the pre-incorporation 'idea-to-prototype' stage. You only need a technical thesis, problem statement, and student ID. When your prototype graduates at Demo Day, we connect you with legal partners to incorporate."
  },
  {
    question: "How does the AI Idea Validation Engine actually work?",
    answer: "NexCampus deconstructs your submission into core engineering claims, BOM components, and target market personas. It searches patent databases for prior-art collisions, calculates a 0-100% Feasibility Score, highlights specific operational risks, and generates a tailored milestone roadmap."
  },
  {
    question: "How do micro-seed funding pledges work?",
    answer: "Micro-grants (typically ₹15,000 to ₹50,000) are pooled from college alumni and local businesses. Funds are disbursed in structured milestone tranches (e.g. 30% on validation for raw parts, 40% on GitHub PR / bench video proof, 30% on pilot test) so teams never receive risky lump-sums."
  },
  {
    question: "What do colleges need to set up a NexCampus micro-incubator?",
    answer: "Zero physical capex is required. Colleges simply designate one faculty innovation coordinator, connect their student portal via SSO/email domain, and register available campus lab equipment into the digital clearinghouse."
  },
  {
    question: "Who owns the Intellectual Property (IP) of student inventions?",
    answer: "The student founders retain 100% of their IP. Every idea submission receives an immutable cryptographic timestamped SHA-256 origin certificate upon upload, proving legal prior invention before any faculty or mentor reviews it."
  }
];

export const merch = [
  {
    id: "m-1",
    name: "NexCampus Demo Day 2026 VIP Pass",
    category: "Event Access",
    price: 499,
    description: "In-person access to Auditorium Hall A pitches, investor networking lunch, and pitch deck booklet.",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "m-2",
    name: "NexCampus Heavyweight Campus Founder Hoodie",
    category: "Apparel",
    price: 1299,
    description: "100% organic combed cotton in Deep Ink Navy with embroidered marigold spark crest. Proceeds back the student micro-seed grant pool.",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&auto=format&fit=crop&q=80"
  },
  {
    id: "m-3",
    name: "NexCampus Micro-Grant Supporter Pin & Certificate",
    category: "Collector",
    price: 299,
    description: "Enamel lapel pin and digital cryptographic contributor badge directly funding prototype parts for first-generation student founders.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&auto=format&fit=crop&q=80"
  }
];

export const demoDayAgenda = {
  date: "Saturday, March 28, 2026",
  time: "10:00 AM – 4:30 PM IST",
  format: "Hybrid (Auditorium Hall A, JEMTEC & Global Live Stream)",
  investorPool: "₹50,00,000 Micro-Angel Syndicate Pool",
  schedule: [
    { time: "10:00 AM", session: "Opening Keynote: Micro-Incubation in Higher Education", speaker: "Dr. Alok Verma & CosmicBanana" },
    { time: "10:30 AM", session: "AgriTech & CleanTech Batch: 3-Min Pitch + Live Hardware Bench Demo", speaker: "AgroSense & HydroWatt" },
    { time: "12:00 PM", session: "BioMEMS & Wearables Track: Transdermal Sensor Showcase", speaker: "BioPatch Pulse & NeuroFocus" },
    { time: "01:30 PM", session: "Institutional Networking & Cross-Campus Lab MOU Signing", speaker: "College Principals & Incubation Directors" },
    { time: "02:30 PM", session: "Campus Logistics & Web3 Track: Live Errands & Badging", speaker: "CampusFlow & MicroCred" },
    { time: "04:00 PM", session: "Micro-Seed Grant Awards & Demo Day Winner Ceremony", speaker: "Angel Investor Jury Panel" }
  ]
};
