import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SkillsSection from "./components/SkillsSection";
import WorkSection from "./components/WorkSection";
import ContactSection from "./components/ContactSection";
import HireMeChat from "./components/HireMeChat";
import ResumeModal from "./components/ResumeModal";
import { PortfolioScene } from "./three/PortfolioScene";

const SECTION_IDS = ["home", "skills", "work", "contact"] as const;

const App = () => {
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const sceneRef = useRef<PortfolioScene | null>(null);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    const scene = new PortfolioScene(host);
    sceneRef.current = scene;

    const handleScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const progress = window.scrollY / maxScroll;
      scene.setScrollProgress(progress);

      // Determine active section based on viewport center
      const probeY = window.scrollY + window.innerHeight * 0.38;
      let current: string = "home";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      scene.dispose();
      sceneRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="portfolio-shell">
      {/* Warm radial ambient background */}
      <div className="ambient-glows" aria-hidden="true">
        <div className="glow-orb orb-top-right" />
        <div className="glow-orb orb-mid-left" />
        <div className="glow-orb orb-bottom-center" />
      </div>

      {/* Fixed Three.js 3D WebGL stage */}
      <div className="three-canvas-host" ref={canvasHostRef} aria-hidden="true" />

      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main className="page-main">
        <HeroSection onNavigate={handleNavigate} />
        <SkillsSection />
        <WorkSection />
        <ContactSection onOpenChat={() => setChatOpen(true)} />
      </main>

      <HireMeChat isOpen={chatOpen} onToggle={setChatOpen} />
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
};

export default App;
