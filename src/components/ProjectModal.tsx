import { useEffect, useRef, type MouseEvent } from 'react';
import type { Project, ProjectLink } from '../data/portfolio';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CloseIcon } from './Icons';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onPlaceholderLink: (label: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onPrev,
  onNext,
  onPlaceholderLink,
}: ProjectModalProps) {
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
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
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
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    const backdrop = panelRef.current?.parentElement;
    if (backdrop) backdrop.scrollTop = 0;
  }, [project.id]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, link: ProjectLink) => {
    if (link.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(link.label);
    }
  };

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
        aria-labelledby="case-study-title"
      >
        <div className="modal-topbar">
          <span className="font-mono-meta" style={{ color: 'var(--accent)' }}>
            NODE_{project.index} // {project.code} · {project.year}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close case study (Escape)"
          >
            <span>ESC</span>
            <CloseIcon size={13} />
          </button>
        </div>

        <div className="modal-content">
          <header>
            <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
              {project.category}
            </span>
            <h2 id="case-study-title" className="modal-title">
              {project.title}
            </h2>
            <p className="modal-subtitle">{project.summary}</p>
          </header>

          <dl className="modal-meta-grid">
            <div>
              <dt className="fact-label">ROLE</dt>
              <dd className="fact-value">{project.role}</dd>
            </div>
            <div>
              <dt className="fact-label">STATUS</dt>
              <dd className="fact-value">{project.duration}</dd>
            </div>
            <div>
              <dt className="fact-label">YEAR</dt>
              <dd className="fact-value tabular">{project.year}</dd>
            </div>
            <div>
              <dt className="fact-label">STACK</dt>
              <dd className="fact-value">{project.stack.join(', ')}</dd>
            </div>
          </dl>

          <div className="modal-hero-img">
            <img src={project.image} alt={project.imageAlt} width={1200} height={900} decoding="async" />
          </div>

          <section className="case-section">
            <h3 className="case-section-label">CONTEXT</h3>
            <p className="case-section-body">{project.caseStudy.context}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">PROBLEM</h3>
            <p className="case-section-body">{project.caseStudy.problem}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">APPROACH</h3>
            <ul className="case-bullets">
              {project.caseStudy.approach.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">ARCHITECTURE</h3>
            <p className="case-section-body">{project.caseStudy.architecture}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">METRICS</h3>
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div className="metrics-strip">
                {project.caseStudy.results.map((metric) => (
                  <div key={metric.label}>
                    <div className="metric-value">{metric.value}</div>
                    <div className="metric-label">{metric.label}</div>
                  </div>
                ))}
              </div>
              <p className="case-section-body">{project.caseStudy.resultSummary}</p>
            </div>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">NEXT_ITERATION</h3>
            <p className="case-section-body">{project.caseStudy.nextSteps}</p>
          </section>

          <section className="case-section">
            <h3 className="case-section-label">LINKS</h3>
            <div className="modal-links">
              {project.links.map((link, idx) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={idx === 0 ? 'btn btn-primary' : 'btn btn-secondary'}
                  target={link.isPlaceholder ? undefined : '_blank'}
                  rel={link.isPlaceholder ? undefined : 'noopener noreferrer'}
                  onClick={(event) => handleLinkClick(event, link)}
                >
                  [ {link.label} ]
                  <ArrowUpRightIcon size={13} />
                </a>
              ))}
            </div>
          </section>

          <nav className="modal-footer-nav" aria-label="Navigate between projects">
            <button type="button" className="modal-nav-btn" onClick={onPrev}>
              <ArrowLeftIcon size={13} />
              <span>PREV_NODE</span>
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext}>
              <span>NEXT_NODE</span>
              <ArrowRightIcon size={13} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
