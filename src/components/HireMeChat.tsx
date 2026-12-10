import { FormEvent, Fragment, KeyboardEvent, useEffect, useRef, useState } from "react";
import { FiMessageSquare, FiRefreshCw, FiSend, FiX } from "react-icons/fi";
import { ChatTurn, RagResponse, queryBrowserRag } from "../rag/candidateRag";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  mode?: RagResponse["mode"];
}

interface HireMeChatProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
}

const STORAGE_KEY = "hiremeai-portfolio-chat-v1";
const RAG_API_BASE_URL = (import.meta.env.VITE_RAG_API_URL ?? "").replace(/\/+$/, "");
const RAG_CHAT_URL = RAG_API_BASE_URL ? `${RAG_API_BASE_URL}/api/chat` : "/api/chat";

const SUGGESTED_QUESTIONS = [
  "What projects has he built?",
  "What did he do during his internships?",
  "Which backend & AI frameworks does he know?",
  "Tell me about his education & certifications.",
];

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedAnswer({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: { type: "p" | "ul"; items: string[] }[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      const prev = blocks[blocks.length - 1];
      if (prev && prev.type === "ul") {
        prev.items.push(bulletMatch[1]);
      } else {
        blocks.push({ type: "ul", items: [bulletMatch[1]] });
      }
    } else {
      blocks.push({ type: "p", items: [line] });
    }
  }

  return (
    <div className="rag-md">
      {blocks.map((block, idx) =>
        block.type === "ul" ? (
          <ul key={idx}>
            {block.items.map((item, itemIdx) => (
              <li key={itemIdx}>{renderInlineBold(item)}</li>
            ))}
          </ul>
        ) : (
          <p key={idx}>{renderInlineBold(block.items[0])}</p>
        )
      )}
    </div>
  );
}

function loadSavedMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is ChatMessage =>
        Boolean(item) &&
        typeof item.id === "string" &&
        (item.role === "user" || item.role === "assistant") &&
        typeof item.content === "string"
    );
  } catch {
    return [];
  }
}

const MODE_LABELS: Record<RagResponse["mode"], string> = {
  "groq-rag": "Groq + RAG",
  "python-rag": "FastAPI RAG",
  "browser-rag": "On-Device RAG",
};

const HireMeChat = ({ isOpen, onToggle }: HireMeChatProps) => {
  const [messages, setMessages] = useState<ChatMessage[]>(loadSavedMessages);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [activeMode, setActiveMode] = useState<RagResponse["mode"]>("browser-rag");
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-16)));
    } catch {
      // Ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") onToggle(false);
    };
    window.addEventListener("keydown", onKey);
    const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(timer);
    };
  }, [isOpen, onToggle]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, busy, isOpen]);

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || busy) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    const historyTurns: ChatTurn[] = messages.slice(-8).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setBusy(true);

    let result: RagResponse;

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 60000);
      try {
        const res = await fetch(RAG_CHAT_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: trimmed, history: historyTurns }),
          signal: controller.signal,
        });

        if (!res.ok) {
          result = {
            answer: `The resume RAG backend returned HTTP ${res.status}. Check the backend logs and Qdrant/Groq configuration.`,
            sources: [],
            mode: "python-rag",
          };
        } else {
          const data = (await res.json()) as Partial<RagResponse>;
          if (!data.answer) throw new Error("Empty answer");
          result = {
            answer: data.answer,
            sources: Array.isArray(data.sources) ? data.sources : [],
            mode: data.mode ?? "python-rag",
          };
        }
      } finally {
        window.clearTimeout(timeoutId);
      }
    } catch {
      result = queryBrowserRag(trimmed, historyTurns);
    }

    setActiveMode(result.mode);
    setMessages((prev) => [
      ...prev,
      {
        id: `a-${Date.now()}`,
        role: "assistant",
        content: result.answer,
        sources: result.sources,
        mode: result.mode,
      },
    ]);
    setBusy(false);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void sendQuestion(input);
    }
  };

  const handleReset = () => {
    if (busy) return;
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <>
      {!isOpen && (
        <button
          type="button"
          className="hireme-fab"
          onClick={() => onToggle(true)}
          aria-label="Open HireMeAI assistant"
        >
          <FiMessageSquare aria-hidden="true" />
          <span>Ask HireMeAI</span>
        </button>
      )}

      {isOpen && (
        <aside
          className="hireme-drawer glass-panel"
          role="dialog"
          aria-label="HireMeAI RAG Assistant"
        >
          <header className="hireme-header">
            <div className="hireme-brand-wrap">
              <div className="hireme-avatar" aria-hidden="true">
                N
              </div>
              <div>
                <div className="hireme-title-row">
                  <strong>HireMeAI</strong>
                  <span className="rag-mode-badge">{MODE_LABELS[activeMode]}</span>
                </div>
                <small>Answers strictly from Nishant&apos;s resume</small>
              </div>
            </div>

            <div className="hireme-header-actions">
              <button
                type="button"
                className="hireme-icon-btn"
                onClick={handleReset}
                disabled={busy || messages.length === 0}
                title="New chat"
                aria-label="Start new chat"
              >
                <FiRefreshCw aria-hidden="true" />
              </button>
              <button
                type="button"
                className="hireme-icon-btn"
                onClick={() => onToggle(false)}
                title="Close"
                aria-label="Close HireMeAI"
              >
                <FiX aria-hidden="true" />
              </button>
            </div>
          </header>

          <div className="hireme-messages" ref={listRef} role="log" aria-live="polite">
            {messages.length === 0 ? (
              <div className="hireme-welcome">
                <h4>Ask anything on Nishant&apos;s resume</h4>
                <p>
                  Grounded strictly in his verified resume Golden Dataset — off-topic or
                  irrelevant questions are declined without guessing.
                </p>
                <div className="hireme-suggestions">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="hireme-suggest-btn"
                      onClick={() => void sendQuestion(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => (
                <div key={msg.id} className={`rag-msg ${msg.role}`}>
                  <div className="rag-bubble">
                    {msg.role === "assistant" ? (
                      <>
                        <FormattedAnswer content={msg.content} />
                      </>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
              ))
            )}

            {busy && (
              <div className="rag-msg assistant">
                <div className="rag-bubble rag-typing" aria-label="Thinking">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <form className="hireme-form" onSubmit={handleSubmit}>
            <textarea
              ref={inputRef}
              rows={1}
              maxLength={600}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about projects, Ollama, FastAPI, internships…"
              aria-label="Ask HireMeAI a question"
            />
            <button
              type="submit"
              className="hireme-send-btn"
              disabled={busy || !input.trim()}
              aria-label="Send question"
            >
              <FiSend aria-hidden="true" />
            </button>
          </form>
        </aside>
      )}
    </>
  );
};

export default HireMeChat;
