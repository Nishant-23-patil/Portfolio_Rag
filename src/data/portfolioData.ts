export interface ProjectItem {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  previewType: "analytics" | "voice" | "radar" | "chart" | "terminal" | "weather";
  metricLabel: string;
  metricValue: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  items: { name: string; tag: string }[];
}

export interface OrbitSkillTile {
  short: string;
  name: string;
  accent: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  org: string;
  location?: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const PROFILE = {
  brand: "nishant.",
  firstName: "Nishant",
  fullName: "Nishant Pravin Chaudhari",
  displayName: "Nishant Chaudhari",
  title: "AI & Python Dev",
  bio: "AI & Data Science graduate building Python applications, local LLM agents with Ollama, and Gemini-powered workflows.",
  summary:
    "Engineering graduate in Artificial Intelligence & Data Science with hands-on experience building Python-based AI applications and LLM-powered agents. Worked with local LLMs through Ollama, Google Gemini API, NLP-based command interpretation, and Python web frameworks. Strong foundation in Python, data structures and algorithms, API integration, and debugging.",
  quote:
    "Give me a hard AI or backend problem and a cup of chai, and I'll ship reliable Python systems.",
  roleLine: "Pune, Maharashtra · Open to Remote & Hybrid",
  email: "nishantchaudhari.work@gmail.com",
  phone: "+91 8432645867",
  location: "Pune, Maharashtra",
  availability: "Open to Remote & Hybrid",
  github: "https://github.com/Nishant-23-patil",
  linkedin: "https://www.linkedin.com/in/nishant-chaudhari-4a8698273/",
};

export const ORBIT_SKILLS: OrbitSkillTile[] = [
  { short: "PY", name: "Python", accent: "#ff7b29" },
  { short: "OL", name: "Ollama", accent: "#fb923c" },
  { short: "AI", name: "Gemini", accent: "#facc15" },
  { short: "FA", name: "FastAPI", accent: "#2dd4bf" },
  { short: "DJ", name: "Django", accent: "#34d399" },
  { short: "FL", name: "Flask", accent: "#38bdf8" },
  { short: "SQL", name: "SQL", accent: "#60a5fa" },
  { short: "ML", name: "Scikit", accent: "#f87171" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "genai",
    label: "Generative AI & LLMs",
    items: [
      { name: "Local LLMs (Ollama)", tag: "Local AI" },
      { name: "Google Gemini API", tag: "LLM" },
      { name: "Agentic AI", tag: "Agents" },
      { name: "Multi-step Workflows", tag: "Orchestration" },
      { name: "NLP Command Parsing", tag: "NLP" },
      { name: "LLM Applications", tag: "Apps" },
    ],
  },
  {
    id: "aiml",
    label: "AI / ML & Data",
    items: [
      { name: "Scikit-learn", tag: "ML" },
      { name: "TensorFlow", tag: "DL" },
      { name: "Hugging Face", tag: "Models" },
      { name: "Pandas & NumPy", tag: "Data" },
      { name: "Matplotlib & Seaborn", tag: "Viz" },
    ],
  },
  {
    id: "backend",
    label: "Backend, DB & CS Core",
    items: [
      { name: "Python", tag: "Core" },
      { name: "SQL", tag: "Queries" },
      { name: "FastAPI", tag: "Async" },
      { name: "Django", tag: "Backend" },
      { name: "Flask & SocketIO", tag: "Realtime" },
      { name: "REST APIs", tag: "Integration" },
      { name: "MongoDB & MySQL", tag: "Databases" },
      { name: "Git, GitHub & Postman", tag: "Tooling" },
      { name: "OOP, DSA & Unit Testing", tag: "CS" },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jul 2026 – Present",
    role: "Data Science Intern",
    org: "Internship",
    summary:
      "Currently working as a Data Science Intern (since July 2026), applying Python, data analysis, and machine learning.",
  },
  {
    period: "Jun 2026 – Jul 2026",
    role: "Python Developer Intern",
    org: "Oasis Infobyte",
    location: "Remote",
    summary:
      "Completed 3 of 5 assigned Python tasks: built an OOP BMI Calculator, a live-API Weather App, and a speech-recognition voice assistant using Git/GitHub workflows.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: "2026",
    degree: "B.E., Artificial Intelligence & Data Science",
    institution: "Sant Gadge Baba Amravati University, Amravati",
    score: "CGPA: 7.28",
  },
  {
    period: "2022",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Maharashtra State Board",
    score: "77.50%",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: "Introduction to Agentic AI",
    issuer: "Simplilearn",
    year: "2026",
  },
  {
    title: "AWS Cloud Practitioner Foundations",
    issuer: "Amazon Web Services",
    year: "2024",
  },
  {
    title: "Python for Data Science",
    issuer: "Edu-versity",
    year: "2024",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "dsa-agent",
    index: "01",
    category: "AGENTIC AI · LOCAL LLMS",
    title: "DSA Problem-Solving Agent",
    description:
      "Python agentic AI application using local LLMs via Ollama to analyze, plan, solve, and explain DSA problems offline.",
    highlights: [
      "Runs completely locally through Ollama without paid external APIs",
      "Multi-step workflow to analyze statements, plan approaches, generate & refine code",
      "Produces step-by-step explanations with time & space complexity across arrays, trees, graphs & DP",
    ],
    tech: ["Python", "Ollama", "Local LLMs", "Agentic AI"],
    previewType: "terminal",
    metricLabel: "Runtime",
    metricValue: "Local Ollama",
  },
  {
    id: "nova-voice",
    index: "02",
    category: "VOICE AI & AUTOMATION",
    title: "Nova — AI & Automation Assistant",
    description:
      "Locally hosted AI assistant with Flask, SocketIO & Gemini (gemini-2.5-flash-lite) automating 6+ Windows workflows.",
    highlights: [
      "NLP-based input interpretation separating Q&A queries from OS system commands",
      "Automated 6+ Windows functions using os, psutil, pyautogui, and subprocess",
      "Integrated note-taking, live weather lookup, and YouTube search across 5+ skill categories",
    ],
    tech: ["Python", "NLP", "Flask", "Gemini API"],
    githubUrl: "https://github.com/Nishant-23-patil/AI-Voice-Assistant_Nova",
    liveUrl: "https://ai-voice-assistant-nova.vercel.app",
    previewType: "voice",
    metricLabel: "Automation",
    metricValue: "6+ OS Skills",
  },
  {
    id: "perform-track",
    index: "03",
    category: "FULL-STACK & AI",
    title: "PerformTrack AI",
    description:
      "Enterprise employee performance & OKR platform with role-based workflows, anomaly validation, and AI document chat.",
    highlights: [
      "Multi-stage review state machine with manager & HR permission guardrails",
      "Deterministic synthetic dataset generator (3,000+ employees, 10,000+ goals)",
      "Rule-based anomaly validation engine with Precision, Recall & F1 scoring",
    ],
    tech: ["FastAPI", "React", "SQLAlchemy", "JWT"],
    githubUrl: "https://github.com/Nishant-23-patil/Perform_Track",
    previewType: "analytics",
    metricLabel: "Scale Seeded",
    metricValue: "10K+ OKRs",
  },
  {
    id: "p2p-audit",
    index: "04",
    category: "DATA & AUDIT ENGINE",
    title: "Procure-to-Pay Engine",
    description:
      "End-to-end P2P data synthesis, RFQ comparison & SHA-256 deterministic audit validation platform.",
    highlights: [
      "Multi-tier managerial approval thresholds & competitive landed-cost RFQ comparisons",
      "Decoupled ground-truth anomaly injection & automated audit reconciliation",
      "Dockerized workflow with an interactive Streamlit portal",
    ],
    tech: ["Python", "Streamlit", "Docker", "Pytest"],
    githubUrl:
      "https://github.com/Nishant-23-patil/Procurement-Workflow-Data-Generation",
    previewType: "radar",
    metricLabel: "Verification",
    metricValue: "SHA-256",
  },
  {
    id: "bmi-tracker",
    index: "05",
    category: "HEALTH ANALYTICS",
    title: "BMI Tracker Pro",
    description:
      "Multi-user Python & web health monitoring app with OOP design, interactive trend charts, and historical logs.",
    highlights: [
      "Built with Python object-oriented architecture and clean multi-user profiles",
      "Interactive canvas trend visualizations and historical log tracking",
      "Deployed live on Vercel for instant cross-device access",
    ],
    tech: ["Python", "OOP", "Canvas", "Vercel"],
    githubUrl: "https://github.com/Nishant-23-patil/BMI-Tracker-Pro-",
    liveUrl: "https://bmi-tracker-pro.vercel.app",
    previewType: "chart",
    metricLabel: "Status",
    metricValue: "Live App",
  },
  {
    id: "weather-suite",
    index: "06",
    category: "API INTEGRATION",
    title: "Weather Suite App",
    description:
      "Live weather integration suite featuring a Glassmorphism web dashboard, Python Tkinter GUI, and CLI tool.",
    highlights: [
      "Integrates live weather & AQI APIs to retrieve real-time city-level forecasts",
      "Synchronized Web Dashboard, Tkinter Desktop GUI, and ANSI-color CLI",
      "Includes auto-geolocation, hourly timelines, and 3-day forecasts",
    ],
    tech: ["Python", "Flask", "Tkinter", "REST API"],
    githubUrl: "https://github.com/Nishant-23-patil/WEATHER_APP",
    previewType: "weather",
    metricLabel: "Interfaces",
    metricValue: "Web · GUI · CLI",
  },
];
