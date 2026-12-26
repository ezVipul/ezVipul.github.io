import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificateModal } from './components/CertificateModal';
import { CertificatesSection } from './components/CertificatesSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceSection } from './components/ExperienceSection';
import { Hero } from './components/Hero';
import { Navbar, type ViewMode } from './components/Navbar';
import { NeuralMapView } from './components/NeuralMapView';
import { ProjectModal } from './components/ProjectModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { WorkSection } from './components/WorkSection';
import { portfolio, type Certificate, type Project } from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';

export default function App() {
  const sectionIds = useMemo(() => portfolio.nav.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  const [viewMode, setViewMode] = useState<ViewMode>('standard');
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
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

  useEffect(() => {
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [viewMode]);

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
      showToast(`Copied ${email}`);
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      showToast(`Email: ${email}`);
    }
  }, [showToast]);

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

  // Global keyboard shortcuts (Ctrl+K, M, C, 1-5, ?)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }

      const tag = (event.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;

      const anyModalOpen = paletteOpen || shortcutsOpen || selectedProject || selectedCert;

      if (event.key === '?') {
        event.preventDefault();
        setShortcutsOpen((prev) => !prev);
      } else if (!anyModalOpen && event.key.toLowerCase() === 'm') {
        event.preventDefault();
        setViewMode((prev) => (prev === 'map' ? 'standard' : 'map'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (!anyModalOpen && event.key.toLowerCase() === 'c') {
        event.preventDefault();
        handleCopyEmail();
      } else if (!anyModalOpen && ['1', '2', '3', '4', '5'].includes(event.key)) {
        const targetNav = portfolio.nav[Number(event.key) - 1];
        if (targetNav) {
          event.preventDefault();
          navigateToSection(targetNav.id);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleCopyEmail, navigateToSection, paletteOpen, selectedCert, selectedProject, shortcutsOpen]);

  const openProjectById = useCallback((projectId: string) => {
    const found = portfolio.projects.find((p) => p.id === projectId);
    if (found) setSelectedProject(found);
  }, []);

  const cycleProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProject || portfolio.projects.length <= 1) return;
      const list = portfolio.projects;
      const currentIdx = list.findIndex((p) => p.id === selectedProject.id);
      setSelectedProject(list[(currentIdx + direction + list.length) % list.length]);
    },
    [selectedProject],
  );

  const cycleCertificate = useCallback(
    (direction: -1 | 1) => {
      if (!selectedCert) return;
      const list = portfolio.certificates;
      const currentIdx = list.findIndex((c) => c.id === selectedCert.id);
      setSelectedCert(list[(currentIdx + direction + list.length) % list.length]);
    },
    [selectedCert],
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        activeSection={activeSection}
        viewMode={viewMode}
        scrollProgress={scrollProgress}
        onChangeView={(mode) => {
          setViewMode(mode);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenShortcuts={() => setShortcutsOpen(true)}
        onNavigateSection={navigateToSection}
      />

      <main id="main-content">
        {viewMode === 'map' ? (
          <NeuralMapView
            onExitToStandard={navigateToSection}
            onOpenProject={openProjectById}
          />
        ) : (
          <>
            <Hero
              copied={copied}
              onCopyEmail={handleCopyEmail}
              onOpenMap={() => {
                setViewMode('map');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <WorkSection onSelectProject={setSelectedProject} />
            <CertificatesSection
              onPreviewCertificate={setSelectedCert}
              onNotify={showToast}
            />
            <AboutSection />
            <ExperienceSection />
          </>
        )}
      </main>

      <ContactFooter
        copied={copied}
        onCopyEmail={handleCopyEmail}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          showNav={portfolio.projects.length > 1}
          onClose={() => setSelectedProject(null)}
          onPrev={() => cycleProject(-1)}
          onNext={() => cycleProject(1)}
        />
      )}

      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
          onPrev={() => cycleCertificate(-1)}
          onNext={() => cycleCertificate(1)}
          onNotify={showToast}
        />
      )}

      {shortcutsOpen && <ShortcutsModal onClose={() => setShortcutsOpen(false)} />}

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
