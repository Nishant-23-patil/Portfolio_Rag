import { FiDownload } from "react-icons/fi";
import { PROFILE } from "../data/portfolioData";

interface NavbarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
  onOpenResume: () => void;
}

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const Navbar = ({ activeSection, onNavigate, onOpenResume }: NavbarProps) => {
  return (
    <header className="top-nav">
      <a
        href="#home"
        className="brand-wordmark"
        onClick={(e) => {
          e.preventDefault();
          onNavigate("home");
        }}
      >
        {PROFILE.brand}
      </a>

      <nav className="pill-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`pill-link ${activeSection === item.id ? "is-active" : ""}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(item.id);
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <button type="button" className="resume-btn" onClick={onOpenResume}>
        <FiDownload aria-hidden="true" />
        <span>Resume</span>
      </button>
    </header>
  );
};

export default Navbar;
