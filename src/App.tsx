import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { WorkSection } from './components/WorkSection';
import { portfolio, type Project } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  const sectionIds = useMemo(() => portfolio.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const copyTimerRef = useRef<number | undefined>(undefined);
  const toastTimerRef = useRef<number | undefined>(undefined);

  useRevealOnScroll();

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      window.clearTimeout(copyTimerRef.current);
      window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleCopyEmail = useCallback(async () => {
    const email = portfolio.profile.email;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const helper = document.createElement('textarea');
        helper.value = email;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }

      setCopied(true);
      showToast(`Copied ${email} to clipboard.`);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast(`Email: ${email}`);
    }
  }, [showToast]);

  const handlePlaceholderLink = useCallback(
    (label: string) => {
      showToast(`Placeholder "${label}" — update this URL in src/data/portfolio.ts`);
    },
    [showToast],
  );

  const cycleProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject) return;
      const list = portfolio.projects;
      const currentIdx = list.findIndex((p) => p.id === selectedProject.id);
      const nextIdx = (currentIdx + direction + list.length) % list.length;
      setSelectedProject(list[nextIdx]);
    },
    [selectedProject],
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar activeSection={activeSection} />

      <main id="main-content">
        <Hero copied={copied} onCopyEmail={handleCopyEmail} />
        <WorkSection onSelectProject={setSelectedProject} />
        <AboutSection />
        <ExperienceSection />
      </main>

      <ContactFooter
        copied={copied}
        onCopyEmail={handleCopyEmail}
        onPlaceholderLink={handlePlaceholderLink}
      />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onPrev={() => cycleProject(-1)}
          onNext={() => cycleProject(1)}
          onPlaceholderLink={handlePlaceholderLink}
        />
      )}

      {toastMessage && (
        <div className="toast" role="status" aria-live="polite">
          {toastMessage}
        </div>
      )}
    </>
  );
}
