import { useEffect } from "react";
import { FiPrinter, FiX } from "react-icons/fi";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ResumeModal = ({ isOpen, onClose }: ResumeModalProps) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div className="resume-modal glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="resume-modal-actions no-print">
          <button
            type="button"
            className="btn-orange-glow btn-sm"
            onClick={() => window.print()}
          >
            <FiPrinter aria-hidden="true" />
            <span>Save / Print PDF</span>
          </button>
          <button
            type="button"
            className="btn-circle-close"
            onClick={onClose}
            aria-label="Close resume"
          >
            <FiX />
          </button>
        </div>

        <div className="resume-sheet">
          <div className="resume-head">
            <div>
              <h2 id="resume-modal-title">{PROFILE.fullName}</h2>
              <p className="resume-role">
                {PROFILE.title} · {PROFILE.availability}
              </p>
            </div>
            <div className="resume-contact-list">
              <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
              <span>
                {PROFILE.phone} · {PROFILE.location}
              </span>
              <a href={PROFILE.github} target="_blank" rel="noreferrer">
                github.com/Nishant-23-patil
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/nishant-chaudhari-4a8698273
              </a>
            </div>
          </div>

          <div className="resume-block">
            <h3>Professional Summary</h3>
            <p>{PROFILE.summary}</p>
          </div>

          <div className="resume-block">
            <h3>Experience</h3>
            {EXPERIENCE.map((exp) => (
              <div key={`${exp.role}-${exp.period}`} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>
                    {exp.role} | {exp.org}
                  </strong>
                  <span>{exp.period}</span>
                </div>
                <p>{exp.summary}</p>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h3>Projects</h3>
            {PROJECTS.slice(0, 4).map((p) => (
              <div key={p.id} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>{p.title}</strong>
                  <span>{p.tech.join(" · ")}</span>
                </div>
                <p>{p.description}</p>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h3>Education</h3>
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="resume-entry">
                <div className="resume-entry-top">
                  <strong>
                    {edu.degree} — {edu.institution}
                  </strong>
                  <span>
                    {edu.score} | {edu.period}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="resume-block">
            <h3>Technical Skills</h3>
            {SKILL_GROUPS.map((g) => (
              <p key={g.id} className="resume-skill-line">
                <strong>{g.label}:</strong> {g.items.map((i) => i.name).join(", ")}
              </p>
            ))}
          </div>

          <div className="resume-block">
            <h3>Certifications</h3>
            {CERTIFICATIONS.map((c) => (
              <p key={c.title} className="resume-skill-line">
                <strong>{c.title}</strong> — {c.issuer} ({c.year})
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
