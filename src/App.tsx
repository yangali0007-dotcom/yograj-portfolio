import { useCallback, useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { CredentialsSection } from './components/CredentialsSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeModal } from './components/ResumeModal';
import { SkillsSection } from './components/SkillsSection';
import type { ProjectItem } from './data/projects';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [resumeOpen, setResumeOpen] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<number | null>(null);

  const showPlaceholderNotice = useCallback((message: string) => {
    setNotice(message);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setNotice(null);
      noticeTimerRef.current = null;
    }, 5500);
  }, []);

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100">
      {/* Skip Link for Keyboard Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-violet-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onPlaceholderNotice={showPlaceholderNotice}
        />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onPlaceholderNotice={showPlaceholderNotice}
        />
        <CredentialsSection onPlaceholderNotice={showPlaceholderNotice} />
        <ContactSection onPlaceholderNotice={showPlaceholderNotice} />
      </main>

      <Footer />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Accessible Non-Blocking Toast for Placeholder Links */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-4 right-4 z-50 flex max-w-md items-start gap-3 rounded-xl border border-white/15 bg-[#121521]/95 p-4 text-xs leading-relaxed text-zinc-200 shadow-2xl backdrop-blur-md sm:left-auto sm:right-5"
        >
          <p className="flex-1">{notice}</p>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Dismiss notice"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
