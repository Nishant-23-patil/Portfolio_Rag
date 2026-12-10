import { FiArrowUpRight, FiGithub, FiLinkedin } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

interface HeroSectionProps {
  onNavigate: (id: string) => void;
}

const HeroSection = ({ onNavigate }: HeroSectionProps) => {
  return (
    <section className="hero-section" id="home">
      <div className="hero-content">
        <p className="hero-greeting">
          Hey, I&apos;m <span className="accent-name">{PROFILE.firstName}</span>{" "}
          <span className="wave-emoji" role="img" aria-label="wave">
            👋
          </span>
        </p>

        <h1 className="hero-title">{PROFILE.title}</h1>

        <p className="hero-bio">{PROFILE.bio}</p>

        <div className="hero-actions">
          <button
            type="button"
            className="btn-orange-glow"
            onClick={() => onNavigate("contact")}
          >
            Hire me
          </button>
          <button
            type="button"
            className="btn-circle-arrow"
            aria-label="Explore projects"
            onClick={() => onNavigate("work")}
            title="View projects"
          >
            <FiArrowUpRight />
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="btn-circle-arrow"
            aria-label="GitHub profile"
            title="GitHub"
          >
            <FiGithub />
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="btn-circle-arrow"
            aria-label="LinkedIn profile"
            title="LinkedIn"
          >
            <FiLinkedin />
          </a>
        </div>

        <div className="hero-quote-card">
          <span className="quote-mark" aria-hidden="true">
            &ldquo;
          </span>
          <p className="quote-text">{PROFILE.quote}</p>
          <div className="quote-author">
            <div className="author-avatar" aria-hidden="true">
              N
            </div>
            <div>
              <div className="author-name">{PROFILE.displayName}</div>
              <div className="author-role">{PROFILE.roleLine}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Reserves breathing room for the floating 3D laptop & orbiting skills on desktop and stacks below on mobile */}
      <div className="hero-3d-spacer" aria-hidden="true" />
    </section>
  );
};

export default HeroSection;
