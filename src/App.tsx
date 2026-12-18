import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { DesktopIcons } from "./components/DesktopIcons";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Collaborations } from "./components/Collaborations";
import { About } from "./components/About";
import { ExperienceCertificates } from "./components/ExperienceCertificates";
import { Skills } from "./components/Skills";
import { CertificationsBadges } from "./components/CertificationsBadges";
import { ResumeSection } from "./components/ResumeSection";
import { Contact } from "./components/Contact";
import { SocialFooter } from "./components/SocialFooter";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-black select-text">
        <a className="skip-link" href="#projects">
          Skip to Content
        </a>

        {/* Top Rounded Mac Menu Bar (as seen in reference image) */}
        <Navbar />

        {/* Desktop Icons (fixed right column with retro SVGs) */}
        <DesktopIcons />

        {/* Main Desktop Workspace Area */}
        <div className="mx-auto max-w-6xl px-3 pt-3 pb-12 md:px-6 md:pr-24">
          <main className="space-y-4">
            <Hero />
            <Projects />
            <Collaborations />
            <About />
            <ExperienceCertificates />
            <Skills />
            <CertificationsBadges />
            <ResumeSection />
            <Contact />
          </main>

          <SocialFooter />
        </div>
      </div>
    </MotionConfig>
  );
}
