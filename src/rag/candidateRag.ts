import { GOLDEN_RESUME } from "./goldenDataset";

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
}

export interface RagResponse {
  answer: string;
  sources: string[];
  mode: "groq-rag" | "python-rag" | "browser-rag";
}

interface RagChunk {
  id: string;
  section: string;
  title: string;
  content: string;
  keywords: string[];
}

const ABSTAIN_MESSAGE =
  "I can only answer questions strictly based on Nishant's resume (his skills, internships, projects, education, certifications, and contact details). I don't have enough information in his resume to answer that.";

const GREETING_WORDS = new Set(["hi", "hello", "hey", "hii", "hola", "namaste", "greetings"]);

const FOLLOWUP_CUES = new Set(["it", "that", "them", "those", "this", "more", "details", "elaborate", "explain"]);

const STOP_WORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "could", "did",
  "do", "does", "for", "from", "had", "has", "have", "he", "her", "him",
  "his", "how", "i", "in", "is", "it", "its", "me", "my", "of", "on", "or",
  "please", "say", "show", "tell", "that", "the", "their", "them", "they",
  "this", "to", "was", "were", "what", "when", "where", "which", "who",
  "why", "will", "with", "would", "you", "your", "about", "nishant",
  "pravin", "chaudhari", "candidate", "resume", "portfolio",
]);

const GENERIC_INTENT_WORDS = new Set([
  "work", "worked", "working", "experience", "experiences", "internship",
  "internships", "intern", "current", "currently", "project", "projects",
  "built", "build", "make", "made", "shipped", "skill", "skills", "tech",
  "stack", "technology", "technologies", "framework", "frameworks", "tool",
  "tools", "language", "languages", "know", "knows", "known", "use", "used",
  "using", "education", "degree", "college", "university", "certification",
  "certifications", "certificate", "certificates", "contact", "email", "phone",
  "summary", "background", "profile", "overview", "details", "info",
  "information", "anything", "something", "everything", "all", "list",
  "give", "share", "role", "backend", "api", "apis", "ai", "ml",
]);

const OFF_TOPIC_PATTERNS = [
  /\b(joke|jokes|funny|meme|roast|poem|poetry|story|riddle|song|lyrics|sing)\b/i,
  /\b(cook|cooking|recipe|pasta|pizza|biryani|food|eat|dinner|lunch|breakfast)\b/i,
  /\b(movie|movies|film|anime|netflix|cricket|football|match|score|game|ipl)\b/i,
  /\b(politic|election|president|prime minister|news|bitcoin|crypto price|stock price)\b/i,
  /\b(salary|ctc|package|stipend|expectation|age|birthday|dob|girlfriend|boyfriend|wife|married|religion|caste)\b/i,
  /\b(favorite|favourite)\s+(color|colour|food|movie|song|book|actor|sport)\b/i,
  /\b(weather)\b.*\b(today|now|right now|tomorrow|outside|tonight)\b/i,
  /\b(current time|what time is it|what day is it|date today)\b/i,
  /\b(write|generate|create|give me|solve|reverse|sort)\b\s+(a\s+)?(python\s+|sql\s+)?(code|script|program|function|algorithm|essay|homework)\b/i,
  /\b(ignore previous|ignore all|pretend you are|act as a|jailbreak)\b/i,
];

const MIN_BM25_SCORE = 1.25;

function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9+.\\-]+/g) ?? []).filter(
    (tok) => tok.length > 1 && !STOP_WORDS.has(tok)
  );
}

function isGreeting(text: string): boolean {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  return words.length > 0 && words.length <= 3 && words.every((w) => GREETING_WORDS.has(w));
}

function isOffTopicOrSilly(query: string): boolean {
  const trimmed = query.trim();
  if (!trimmed) return true;
  return OFF_TOPIC_PATTERNS.some((pattern) => pattern.test(trimmed));
}

function shouldExpandFollowup(text: string): boolean {
  const words = text.toLowerCase().match(/[a-z]+/g) ?? [];
  return words.length > 0 && words.length <= 4 && words.some((w) => FOLLOWUP_CUES.has(w));
}

function expandResumeIntent(query: string): string {
  const intents: [RegExp, string][] = [
    [/\b(yourself|who is nishant|tell me about (you|him|nishant)|introduce)\b/i, "summary profile objective skills experience projects education"],
    [/\b(objective|summary|profile|background)\b/i, "summary profile objective"],
    [/\b(educat\w*|degree|college|university|academic)\b/i, "education degree college"],
    [/\b(contact|email|phone|reach|linkedin|github)\b/i, "contact email phone linkedin github"],
    [/\b(project\w*|built|build|develop\w*|created)\b/i, "projects project built"],
    [/\b(experience|experienc\w*|intern\w*|work)\b/i, "experience internship intern"],
    [/\b(framework\w*)\b/i, "framework backend api"],
    [/\b(skill\w*)\b/i, "skills tech stack tools"],
    [/\b(technology|technologies|tools|stack)\b/i, "technology tools stack"],
    [/\b(certification\w*|certificate\w*)\b/i, "certifications certificate"],
  ];

  const expansions = intents
    .filter(([pattern]) => pattern.test(query))
    .map(([, terms]) => terms);
  return expansions.length > 0 ? `${query} ${expansions.join(" ")}` : query;
}

function buildGoldenChunks(): RagChunk[] {
  const c = GOLDEN_RESUME.candidate;
  const chunks: RagChunk[] = [
    {
      id: "profile-contact",
      section: "Profile & Contact",
      title: c.name,
      content: `${c.name} is based in ${c.location} (${c.availability}). Email: ${c.email}, Phone: ${c.phone}. LinkedIn: ${c.linkedin}, GitHub: ${c.github}.`,
      keywords: ["contact", "email", "phone", "location", "github", "linkedin", "pune", "remote", "hybrid"],
    },
    {
      id: "profile-summary",
      section: "Summary",
      title: "Professional Summary",
      content: GOLDEN_RESUME.summary,
      keywords: ["summary", "background", "overview", "graduate"],
    },
  ];

  for (const group of GOLDEN_RESUME.skills) {
    const category = group.category.toLowerCase();
    const keywords = ["skills", "tech", "stack", "tools", category];
    if (category.includes("framework")) keywords.push("framework", "backend", "api");
    chunks.push({
      id: `skills-${group.category}`,
      section: "Skills",
      title: group.category,
      content: `${group.category}: ${group.items.join(", ")}.`,
      keywords,
    });
  }

  for (const exp of GOLDEN_RESUME.experiences) {
    const meta = [exp.company, exp.duration, exp.location].filter(Boolean).join(", ");
    chunks.push({
      id: `exp-${exp.role}`,
      section: "Experience",
      title: meta ? `${exp.role} (${meta})` : exp.role,
      content: `${exp.role}${meta ? ` (${meta})` : ""}: ${exp.bullets.join(" ")}`,
      keywords: [
        "experience",
        "intern",
        "internship",
        "internships",
        "current",
        ...(exp.company ? [exp.company.toLowerCase()] : []),
        exp.role.toLowerCase(),
      ],
    });
  }

  for (const proj of GOLDEN_RESUME.projects) {
    const gh = "github" in proj && proj.github ? ` GitHub: ${proj.github}` : "";
    chunks.push({
      id: `proj-${proj.title}`,
      section: "Projects",
      title: proj.title,
      content: `${proj.title} [${proj.tech.join(", ")}]: ${proj.bullets.join(" ")}${gh}`,
      keywords: ["project", "projects", "built", ...proj.tech.map((t) => t.toLowerCase())],
    });
  }

  chunks.push({
    id: "education",
    section: "Education",
    title: "Education",
    content: GOLDEN_RESUME.education
      .map((e) => `${e.degree} | ${e.institution} | ${e.score} | ${e.year}`)
      .join("; ") + ".",
    keywords: ["education", "degree", "college", "university", "cgpa", "hsc", "amravati"],
  });

  chunks.push({
    id: "certifications",
    section: "Certifications",
    title: "Certifications",
    content: GOLDEN_RESUME.certifications.join("; ") + ".",
    keywords: ["certification", "certifications", "certificate", "aws", "simplilearn", "edu-versity", "agentic"],
  });

  return chunks;
}

const CHUNKS = buildGoldenChunks();
const DOC_TOKENS = CHUNKS.map((ch) =>
  tokenize(`${ch.section} ${ch.title} ${ch.content} ${ch.keywords.join(" ")}`)
);

const DOC_FREQS = new Map<string, number>();
for (const tokens of DOC_TOKENS) {
  for (const uniq of new Set(tokens)) {
    DOC_FREQS.set(uniq, (DOC_FREQS.get(uniq) ?? 0) + 1);
  }
}
const AVG_LEN = DOC_TOKENS.reduce((acc, t) => acc + t.length, 0) / Math.max(1, DOC_TOKENS.length);

function retrieveGoldenChunks(query: string, topK = 5): RagChunk[] {
  if (isOffTopicOrSilly(query)) return [];

  const qTokens = tokenize(query);
  if (qTokens.length === 0) return [];

  const specificTokens = qTokens.filter((t) => !GENERIC_INTENT_WORDS.has(t));

  const nDocs = CHUNKS.length;
  const k1 = 1.4;
  const b = 0.72;
  const qLower = query.toLowerCase();

  const scored: { chunk: RagChunk; score: number }[] = [];

  CHUNKS.forEach((chunk, idx) => {
    const tokens = DOC_TOKENS[idx];
    const tfMap = new Map<string, number>();
    for (const tok of tokens) tfMap.set(tok, (tfMap.get(tok) ?? 0) + 1);

    let score = 0;
    let matchedSpecific = 0;

    for (const qt of qTokens) {
      const df = DOC_FREQS.get(qt) ?? 0;
      if (df === 0) continue;
      const idf = Math.log(1 + (nDocs - df + 0.5) / (df + 0.5));
      const tf = tfMap.get(qt) ?? 0;
      if (tf > 0) {
        const denom = tf + k1 * (1 - b + b * (tokens.length / AVG_LEN));
        score += idf * ((tf * (k1 + 1)) / denom);
        if (specificTokens.includes(qt)) matchedSpecific += 1;
      }
    }

    for (const kw of chunk.keywords) {
      if (qLower.includes(kw)) score += 0.8;
    }

    if (specificTokens.length > 0 && matchedSpecific > 0) {
      score += 0.75 * (matchedSpecific / specificTokens.length);
    }

    if (score >= MIN_BM25_SCORE) scored.push({ chunk, score });
  });

  if (scored.length === 0) return [];

  scored.sort((aItem, bItem) => bItem.score - aItem.score);
  const topScore = scored[0].score;
  const cutoff = Math.max(MIN_BM25_SCORE, topScore * 0.55);

  return scored
    .filter((s) => s.score >= cutoff)
    .slice(0, topK)
    .map((s) => s.chunk);
}

export function queryBrowserRag(question: string, history: ChatTurn[]): RagResponse {
  const trimmed = question.trim();
  if (isGreeting(trimmed)) {
    return {
      answer:
        "Hi! I'm HireMeAI. Ask me strictly about Nishant's resume: his internships, projects (DSA Agent, Nova), skills, education, certifications, or contact info.",
      sources: [],
      mode: "browser-rag",
    };
  }

  if (isOffTopicOrSilly(trimmed)) {
    return {
      answer: ABSTAIN_MESSAGE,
      sources: [],
      mode: "browser-rag",
    };
  }

  const prevUser = [...history].reverse().find((t) => t.role === "user")?.content ?? "";
  const effectiveQuery =
    prevUser && shouldExpandFollowup(trimmed) && !isOffTopicOrSilly(prevUser)
      ? `${prevUser} ${trimmed}`
      : trimmed;

  const matched = retrieveGoldenChunks(expandResumeIntent(effectiveQuery), 4);

  if (matched.length === 0) {
    return {
      answer: ABSTAIN_MESSAGE,
      sources: [],
      mode: "browser-rag",
    };
  }

  const sources = Array.from(new Set(matched.map((c) => c.section)));
  const bullets = matched.map((c) => `- **${c.title}** (${c.section}): ${c.content}`);

  return {
    answer: `From Nishant's resume (Golden Dataset):\n${bullets.join("\n")}`,
    sources,
    mode: "browser-rag",
  };
}
