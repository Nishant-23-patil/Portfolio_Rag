import { useState } from "react";
import { FiArrowRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMessageSquare } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

interface ContactSectionProps {
  onOpenChat: () => void;
}

const ContactSection = ({ onOpenChat }: ContactSectionProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-overlay">
        <span className="section-eyebrow">CONTACT</span>
        <h2 className="contact-heading">
          Let&apos;s build <span className="accent-text">something.</span>
        </h2>
        <p className="contact-sub">
          {PROFILE.location} · {PROFILE.availability} · AI, LLM Agents &amp; Python Engineering.
        </p>

        <div className="contact-cta-row">
          <a href={`mailto:${PROFILE.email}`} className="btn-orange-glow">
            <span>Say hello</span>
            <FiArrowRight aria-hidden="true" />
          </a>
          <button
            type="button"
            className="btn-glass-secondary"
            onClick={handleCopyEmail}
          >
            {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            <span>{copied ? "Email copied" : PROFILE.email}</span>
          </button>
        </div>

        <div className="contact-social-row">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="social-pill-link"
          >
            <FiGithub aria-hidden="true" />
            <span>GitHub · Nishant-23-patil</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="social-pill-link"
          >
            <FiLinkedin aria-hidden="true" />
            <span>LinkedIn · Nishant Chaudhari</span>
          </a>
          <button
            type="button"
            className="social-pill-link social-pill-btn"
            onClick={onOpenChat}
          >
            <FiMessageSquare aria-hidden="true" />
            <span>Ask HireMeAI</span>
          </button>
        </div>
      </div>

      <footer className="site-footer">
        <div className="footer-links">
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            <FiGithub aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            <FiLinkedin aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a href={`mailto:${PROFILE.email}`} className="footer-link">
            <FiMail aria-hidden="true" />
            <span>Email</span>
          </a>
        </div>
        <p className="footer-copy">
          Designed &amp; Built by {PROFILE.displayName} · 2026
        </p>
      </footer>
    </section>
  );
};

export default ContactSection;
