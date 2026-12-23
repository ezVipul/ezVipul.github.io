import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar, type ViewMode } from './components/Navbar';
import { NeuralMapView } from './components/NeuralMapView';
import { ProjectModal } from './components/ProjectModal';
import { WorkSection } from './components/WorkSection';
import { portfolio, type Project } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  const sectionIds = useMemo(() => portfolio.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [viewMode, setViewMode] = useState<ViewMode>('standard');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const copyTimerRef = useRef<number | undefined>(undefined);
  const toastTimerRef = useRef<number | undefined>(undefined);

  useRevealOnScroll(viewMode);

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

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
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
      showToast(`COPIED // ${email}`);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast(`EMAIL // ${email}`);
    }
  }, [showToast]);

  const handlePlaceholderLink = useCallback(
    (label: string) => {
      showToast(`TEMPLATE_LINK "${label}" // EDIT IN src/data/portfolio.ts`);
    },
    [showToast],
  );

  const navigateToSection = useCallback((sectionId?: string) => {
    setViewMode('standard');
    if (!sectionId) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.setTimeout(() => {
      const target = document.getElementById(sectionId);
      target?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  }, []);

  const openProjectById = useCallback((projectId: string) => {
    const found = portfolio.projects.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  }, []);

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

      <Navbar
        activeSection={activeSection}
        viewMode={viewMode}
        onChangeView={(mode) => {
          setViewMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPalette={() => setPaletteOpen(true)}
        onNavigateSection={navigateToSection}
      />

      <main id="main-content">
        {viewMode === 'neural' ? (
          <NeuralMapView
            onExitToStandard={navigateToSection}
            onOpenProject={openProjectById}
          />
        ) : (
          <>
            <Hero
              copied={copied}
              onCopyEmail={handleCopyEmail}
              onOpenNeuralMap={() => {
                setViewMode('neural');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <WorkSection onSelectProject={setSelectedProject} />
            <AboutSection />
            <ExperienceSection />
          </>
        )}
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

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onNavigateSection={navigateToSection}
          onChangeView={(mode) => {
            setViewMode(mode);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenProject={openProjectById}
          onCopyEmail={handleCopyEmail}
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
