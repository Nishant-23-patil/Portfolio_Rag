import { useState } from "react";
import { FiAward, FiBookOpen, FiBriefcase } from "react-icons/fi";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SKILL_GROUPS,
} from "../data/portfolioData";

const SkillsSection = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const visibleGroups =
    activeTab === "all"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeTab);

  return (
    <section className="skills-section" id="skills">
      <div className="section-header">
        <span className="section-eyebrow">SKILLS &amp; BACKGROUND</span>
        <h2 className="section-heading">
          Stack that ships <span className="accent-text">intelligent systems</span>
        </h2>
      </div>

      <div className="glass-panel summary-banner">
        <span className="summary-label">ABOUT</span>
        <p className="summary-text">{PROFILE.summary}</p>
      </div>

      <div className="skills-tabs" role="tablist" aria-label="Skill categories">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "all"}
          className={`tab-pill ${activeTab === "all" ? "is-active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          All
        </button>
        {SKILL_GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            role="tab"
            aria-selected={activeTab === group.id}
            className={`tab-pill ${activeTab === group.id ? "is-active" : ""}`}
            onClick={() => setActiveTab(group.id)}
          >
            {group.label}
          </button>
        ))}
      </div>

      <div className="skills-cards-grid">
        {visibleGroups.map((group) => (
          <div key={group.id} className="glass-panel skill-group-card">
            <h3 className="skill-group-title">{group.label}</h3>
            <div className="skill-pills-wrap">
              {group.items.map((item) => (
                <div key={item.name} className="skill-chip">
                  <span>{item.name}</span>
                  <small>{item.tag}</small>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="background-subsection">
        <div className="sub-heading-row">
          <FiBriefcase aria-hidden="true" />
          <h3>Experience</h3>
        </div>
        <div className="two-col-grid">
          {EXPERIENCE.map((exp) => (
            <article key={`${exp.role}-${exp.period}`} className="glass-panel exp-card">
              <div className="exp-top">
                <span className="exp-org">
                  {exp.org}
                  {exp.location ? ` · ${exp.location}` : ""}
                </span>
                <span className="exp-period">{exp.period}</span>
              </div>
              <h4 className="exp-role">{exp.role}</h4>
              <p className="exp-summary">{exp.summary}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="background-subsection">
        <div className="sub-heading-row">
          <FiBookOpen aria-hidden="true" />
          <h3>Education</h3>
        </div>
        <div className="two-col-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.degree} className="glass-panel exp-card">
              <div className="exp-top">
                <span className="exp-org">{edu.institution}</span>
                <span className="exp-period">{edu.period}</span>
              </div>
              <h4 className="exp-role">{edu.degree}</h4>
              <p className="edu-score">{edu.score}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="background-subsection">
        <div className="sub-heading-row">
          <FiAward aria-hidden="true" />
          <h3>Certifications</h3>
        </div>
        <div className="certifications-grid">
          {CERTIFICATIONS.map((cert) => (
            <div key={cert.title} className="glass-panel cert-card">
              <div className="cert-title">{cert.title}</div>
              <div className="cert-meta">
                <span>{cert.issuer}</span>
                <span className="cert-year">{cert.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
