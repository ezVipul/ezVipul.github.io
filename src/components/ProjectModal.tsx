import { useEffect, useRef } from 'react';
import type { Project } from '../data/portfolio';
import { Esp32BlockDiagram } from './Esp32BlockDiagram';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './Icons';

interface ProjectModalProps {
  project: Project;
  showNav: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, showNav, onClose, onPrev, onNext }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      if (showNav && event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }
      if (showNav && event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      previouslyFocused?.focus();
    };
  }, [onClose, onPrev, onNext, showNav]);

  useEffect(() => {
    const backdrop = panelRef.current?.parentElement;
    if (backdrop) backdrop.scrollTop = 0;
  }, [project.id]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <div className="modal-topbar">
          <span className="font-mono-meta" style={{ color: 'var(--accent)' }}>
            Project {project.index} · {project.year}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <span>Close</span>
            <CloseIcon size={13} />
          </button>
        </div>

        <div className="modal-content">
          <header>
            <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
              {project.category}
            </span>
            <h2 id="project-modal-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-subtitle">{project.summary}</p>
          </header>

          <dl className="modal-meta-grid">
            <div>
              <dt className="fact-label">Role</dt>
              <dd className="fact-value">{project.role}</dd>
            </div>
            <div>
              <dt className="fact-label">Status</dt>
              <dd className="fact-value">{project.status}</dd>
            </div>
            <div>
              <dt className="fact-label">Year</dt>
              <dd className="fact-value tabular">{project.year}</dd>
            </div>
            <div>
              <dt className="fact-label">Built with</dt>
              <dd className="fact-value">{project.stack.join(', ')}</dd>
            </div>
          </dl>

          <div className="modal-hero-img">
            <img src={project.image} alt={project.imageAlt} width={960} height={720} decoding="async" />
          </div>

          {project.id === 'esp32-spotify-keychain' && (
            <section className="case-section">
              <h3 className="case-section-label">Block Diagram</h3>
              <Esp32BlockDiagram />
            </section>
          )}

          <section className="case-section">
            <h3 className="case-section-label">Overview</h3>
            <p className="case-section-body">{project.details.overview}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">Goal</h3>
            <p className="case-section-body">{project.details.goal}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">What I Built</h3>
            <ul className="case-bullets">
              {project.details.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">How It Works</h3>
            <p className="case-section-body">{project.details.howItWorks}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">Highlights</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div className="metrics-strip">
                {project.details.highlights.map((metric) => (
                  <div key={metric.label}>
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
              <p className="case-section-body">{project.details.outcome}</p>
            </div>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">Links</h3>
            <div className="modal-links">
              {project.links.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={idx === 0 ? 'btn btn-cta' : 'btn btn-secondary'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ArrowUpRightIcon size={13} />
                </a>
              ))}
            </div>
          </section>

          {showNav && (
            <nav className="modal-footer-nav" aria-label="Navigate between projects">
              <button type="button" className="modal-nav-btn" onClick={onPrev}>
                <ArrowLeftIcon size={13} />
                <span>Previous</span>
              </button>
              <button type="button" className="modal-nav-btn" onClick={onNext}>
                <span>Next</span>
                <ArrowRightIcon size={13} />
              </button>
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
