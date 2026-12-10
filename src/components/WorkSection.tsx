import { useEffect, useRef, useState } from "react";
import { FiArrowRight, FiArrowUpRight, FiCpu, FiGithub, FiRotateCw } from "react-icons/fi";
import { PROFILE, PROJECTS, ProjectItem } from "../data/portfolioData";

function ProjectPreview({ project }: { project: ProjectItem }) {
  return (
    <div className={`project-preview preview-${project.previewType}`}>
      <div className="preview-window-bar">
        <div className="window-dots" aria-hidden="true">
          <span className="dot-red" />
          <span className="dot-amber" />
          <span className="dot-green" />
        </div>
        <span className="preview-metric-pill">
          {project.metricLabel}: <strong>{project.metricValue}</strong>
        </span>
      </div>

      {project.previewType === "analytics" && (
        <div className="preview-visual-analytics">
          <div className="kpi-readout">3,000+ Employees · 99.4% Audit</div>
          <div className="mini-bars" aria-hidden="true">
            <span style={{ height: "42%" }} />
            <span style={{ height: "64%" }} />
            <span style={{ height: "54%" }} />
            <span style={{ height: "86%" }} />
            <span style={{ height: "72%" }} />
            <span style={{ height: "96%" }} />
          </div>
        </div>
      )}

      {project.previewType === "voice" && (
        <div className="preview-visual-voice">
          <div className="chat-bubble left">&ldquo;Nova, check CPU &amp; open VS Code&rdquo;</div>
          <div className="chat-bubble right">CPU at 18%. Launching VS Code ⚡</div>
          <div className="voice-orb" aria-hidden="true">
            <span className="voice-core">Nova</span>
          </div>
        </div>
      )}

      {project.previewType === "radar" && (
        <div className="preview-visual-radar" aria-hidden="true">
          <div className="radar-sphere">
            <div className="radar-ring r1" />
            <div className="radar-ring r2" />
            <div className="radar-dot d1" />
            <div className="radar-dot d2" />
            <div className="radar-dot d3" />
          </div>
          <div className="radar-status">SHA-256 Deterministic Audit</div>
        </div>
      )}

      {project.previewType === "chart" && (
        <div className="preview-visual-chart" aria-hidden="true">
          <svg viewBox="0 0 220 74" className="trend-svg">
            <defs>
              <linearGradient id="bmiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff7b29" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#ff7b29" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M10 56 Q 48 48, 76 42 T 140 28 T 210 18 L 210 70 L 10 70 Z"
              fill="url(#bmiGrad)"
            />
            <path
              d="M10 56 Q 48 48, 76 42 T 140 28 T 210 18"
              fill="none"
              stroke="#ff7b29"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="210" cy="18" r="4.5" fill="#ffd2a8" />
          </svg>
          <div className="chart-caption">Interactive Trend &amp; Multi-User Logs</div>
        </div>
      )}

      {project.previewType === "terminal" && (
        <div className="preview-visual-terminal">
          <code>$ python dsa_agent.py --topic graphs</code>
          <code>[OLLAMA] Planning optimal Dijkstra step...</code>
          <code className="term-ok">[DONE] O((V+E) log V) · Refined &amp; verified</code>
        </div>
      )}

      {project.previewType === "weather" && (
        <div className="preview-visual-weather">
          <div className="weather-temp">27°C</div>
          <div className="weather-meta">
            <span>AQI 34 · Good</span>
            <span>Web · GUI · CLI</span>
          </div>
        </div>
      )}
    </div>
  );
}

const WorkSection = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [visibleIds, setVisibleIds] = useState<Record<string, boolean>>({});
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-project-id");
            if (id) {
              setVisibleIds((prev) => ({ ...prev, [id]: true }));
            }
          }
        });
      },
      { threshold: 0.16 }
    );

    cardsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="work-section" id="work">
      <div className="section-header centered">
        <span className="section-eyebrow">SELECTED WORK</span>
        <h2 className="section-heading">
          Things I&apos;ve <span className="accent-text">shipped</span>
        </h2>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project, idx) => {
          const isFlipped = !!flippedIds[project.id];
          const isVisible = !!visibleIds[project.id];

          return (
            <div
              key={project.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              data-project-id={project.id}
              className={`project-card-scene ${isVisible ? "is-revealed" : ""}`}
              style={{ transitionDelay: `${(idx % 3) * 90}ms` }}
            >
              <div className={`project-card-inner ${isFlipped ? "is-flipped" : ""}`}>
                {/* Front Face */}
                <article className="project-face project-front glass-panel">
                  <ProjectPreview project={project} />

                  <div className="project-body">
                    <div className="project-meta-row">
                      <span className="project-index-cat">
                        {project.index} / {project.category}
                      </span>
                      <button
                        type="button"
                        className="flip-trigger"
                        onClick={() => toggleFlip(project.id)}
                        aria-label={`Flip ${project.title} for technical highlights`}
                        title="Flip for highlights"
                      >
                        <FiRotateCw aria-hidden="true" />
                        <span>Details</span>
                      </button>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-tech-row">
                      {project.tech.map((t) => (
                        <span key={t} className="tech-pill">
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="project-links">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link primary-link"
                        >
                          <span>View live</span>
                          <FiArrowRight aria-hidden="true" />
                        </a>
                      )}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-link"
                        >
                          <FiGithub aria-hidden="true" />
                          <span>GitHub</span>
                          <FiArrowUpRight aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          className="project-link project-link-btn"
                          onClick={() => toggleFlip(project.id)}
                        >
                          <FiCpu aria-hidden="true" />
                          <span>Architecture</span>
                          <FiArrowRight aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </article>

                {/* Back Face */}
                <article className="project-face project-back glass-panel">
                  <div className="project-back-top">
                    <span className="project-index-cat">
                      {project.index} / ARCHITECTURE
                    </span>
                    <button
                      type="button"
                      className="flip-trigger"
                      onClick={() => toggleFlip(project.id)}
                      aria-label={`Flip ${project.title} back to preview`}
                    >
                      <FiRotateCw aria-hidden="true" />
                      <span>Preview</span>
                    </button>
                  </div>

                  <h3 className="project-title">{project.title}</h3>

                  <ul className="project-highlights">
                    {project.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="project-tech-row">
                    {project.tech.map((t) => (
                      <span key={t} className="tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link primary-link"
                      >
                        <span>View live</span>
                        <FiArrowRight aria-hidden="true" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        <FiGithub aria-hidden="true" />
                        <span>Source Code</span>
                        <FiArrowUpRight aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </div>
            </div>
          );
        })}
      </div>

      <div className="work-footer-cta">
        <a
          href={PROFILE.github}
          target="_blank"
          rel="noreferrer"
          className="btn-glass-secondary"
        >
          <FiGithub aria-hidden="true" />
          <span>Explore all repositories on GitHub</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};

export default WorkSection;
