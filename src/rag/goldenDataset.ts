export const GOLDEN_RESUME = {
  candidate: {
    name: "Nishant Pravin Chaudhari",
    location: "Pune, Maharashtra",
    availability: "Open to Remote & Hybrid",
    phone: "+91 8432645867",
    email: "nishantchaudhari.work@gmail.com",
    linkedin: "https://www.linkedin.com/in/nishant-chaudhari-4a8698273/",
    github: "https://github.com/Nishant-23-patil",
  },
  summary:
    "Engineering graduate in Artificial Intelligence & Data Science with hands-on experience building Python-based AI applications and LLM-powered agents. Worked with local LLMs through Ollama, Google Gemini API, NLP-based command interpretation, and Python web frameworks. Strong foundation in Python, data structures and algorithms, API integration, debugging, and building practical AI solutions through internship and self-initiated projects.",
  skills: [
    { category: "Programming", items: ["Python", "SQL"] },
    {
      category: "Generative AI & LLMs",
      items: [
        "LLM applications",
        "local LLMs",
        "Ollama",
        "Google Gemini API",
        "agentic AI",
        "multi-step agent workflows",
      ],
    },
    {
      category: "AI/ML & Data",
      items: [
        "NLP",
        "Scikit-learn",
        "TensorFlow",
        "Hugging Face",
        "Pandas",
        "NumPy",
        "Matplotlib",
        "Seaborn",
      ],
    },
    {
      category: "Frameworks & APIs",
      items: ["Flask", "Flask-SocketIO", "Django", "FastAPI", "REST APIs", "API integration"],
    },
    {
      category: "Databases & Tools",
      items: ["MongoDB", "MySQL", "Git", "GitHub", "Postman", "VS Code"],
    },
    {
      category: "Computer Science",
      items: [
        "OOP",
        "Data Structures & Algorithms",
        "problem-solving",
        "debugging",
        "unit testing",
      ],
    },
  ],
  experiences: [
    {
      role: "Data Science Intern",
      company: "",
      duration: "July 2026 – Present",
      location: "",
      bullets: ["Currently working as a Data Science Intern (July 2026 to Present)."],
    },
    {
      role: "Python Developer Intern",
      company: "Oasis Infobyte",
      duration: "Jun 2026 – Jul 2026",
      location: "Remote",
      bullets: [
        "Completed 3 of 5 assigned Python development tasks, independently designing, implementing, and testing standalone applications.",
        "Built a BMI Calculator using Python and object-oriented programming; developed a Weather App integrating a live API to retrieve city-level weather data.",
        "Created a Python voice assistant using speech recognition to interpret and execute basic voice commands.",
        "Used Git and GitHub for version control and code integration; collaborated on debugging, testing, and code reviews.",
      ],
    },
  ],
  projects: [
    {
      title: "DSA Problem-Solving Agent",
      tech: ["Python", "Ollama", "Local LLMs", "Agentic AI"],
      bullets: [
        "Built a Python-based agentic AI application that uses local LLMs through Ollama to solve Data Structures and Algorithms problems without relying on paid external APIs.",
        "Designed a multi-step workflow to analyse problem statements, plan solution approaches, generate code, and iteratively refine outputs.",
        "Generated step-by-step explanations with time and space complexity analysis across arrays, trees, graphs, and dynamic programming.",
      ],
    },
    {
      title: "Nova — AI Question-Answering & Windows Automation Assistant",
      tech: ["Python", "NLP", "Flask", "Flask-SocketIO", "Gemini API"],
      github: "https://github.com/Nishant-23-patil/AI-Voice-Assistant_Nova",
      bullets: [
        "Developed a locally hosted AI assistant using Python, Flask, and Flask-SocketIO, integrating Google Gemini API (gemini-2.5-flash-lite) for natural-language question answering.",
        "Applied NLP-based input interpretation to distinguish questions from system commands and automated 6+ Windows functions using os, psutil, pyautogui, and subprocess.",
        "Integrated note-taking, live weather lookup, and YouTube search/playback across 5+ assistant skill categories.",
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor of Engineering, Artificial Intelligence & Data Science",
      institution: "Sant Gadge Baba Amravati University, Amravati",
      score: "CGPA: 7.28",
      year: "2026",
    },
    {
      degree: "Higher Secondary Certificate (HSC)",
      institution: "Maharashtra State Board",
      score: "77.50%",
      year: "2022",
    },
  ],
  certifications: [
    "Introduction to Agentic AI — Simplilearn (2026)",
    "AWS Cloud Practitioner Foundations — Amazon Web Services (2024)",
    "Python for Data Science — Edu-versity (2024)",
  ],
} as const;
