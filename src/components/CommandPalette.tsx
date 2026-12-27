import { useEffect, useMemo, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';
import type { ViewMode } from './Navbar';

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  run: () => void;
}

interface CommandPaletteProps {
  onClose: () => void;
  onNavigateSection: (sectionId: string) => void;
  onChangeView: (mode: ViewMode) => void;
  onOpenProject: (projectId: string) => void;
  onCopyEmail: () => void;
}

export function CommandPalette({
  onClose,
  onNavigateSection,
  onChangeView,
  onOpenProject,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      {
        id: 'mode-map',
        title: 'Open Career Trajectory',
        subtitle: 'Explore connected education, project, and links',
        tag: 'View',
        run: () => onChangeView('map'),
      },
      {
        id: 'mode-standard',
        title: 'Open Overview',
        subtitle: 'Normal scrolling portfolio page',
        tag: 'View',
        run: () => onChangeView('standard'),
      },
      {
        id: 'action-copy-email',
        title: 'Copy email address',
        subtitle: portfolio.profile.email,
        tag: 'Action',
        run: onCopyEmail,
      },
      {
        id: 'action-resume',
        title: 'Open Resume (Printable A4)',
        subtitle: 'Opens in a new tab (/resume.html)',
        tag: 'Link',
        run: () => window.open(portfolio.profile.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    const sections: CommandItem[] = portfolio.nav.map((navItem) => ({
      id: `sec-${navItem.id}`,
      title: `Go to ${navItem.label}`,
      subtitle: `Section on overview page`,
      tag: 'Section',
      run: () => onNavigateSection(navItem.id),
    }));

    const projects: CommandItem[] = portfolio.projects.map((project) => ({
      id: `proj-${project.id}`,
      title: project.title,
      subtitle: project.stack.join(', '),
      tag: 'Project',
      run: () => onOpenProject(project.id),
    }));

    const certificates: CommandItem[] = portfolio.certificates.map((cert) => ({
      id: `cert-${cert.id}`,
      title: cert.title,
      subtitle: `${cert.category} · ${cert.issuer}`,
      tag: 'Certificate',
      run: () => window.open(cert.fileUrl, '_blank', 'noopener,noreferrer'),
    }));

    const socials: CommandItem[] = portfolio.socials
      .filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn')
      .map((social) => ({
        id: `soc-${social.label}`,
        title: `Open ${social.label}`,
        subtitle: social.handle,
        tag: 'External',
        run: () => window.open(social.href, '_blank', 'noopener,noreferrer'),
      }));

    return [...base, ...sections, ...projects, ...certificates, ...socials];
  }, [onChangeView, onCopyEmail, onNavigateSection, onOpenProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].run();
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, filtered, onClose]);

  return (
    <div
      className="palette-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette-panel" role="dialog" aria-modal="true" aria-label="Quick search">
        <div className="palette-input-row">
          <span className="palette-prompt" aria-hidden="true">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, education, skills, or links..."
            aria-label="Search portfolio"
          />
          <button type="button" className="modal-close" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="palette-results" role="listbox">
          {filtered.length === 0 ? (
            <div className="palette-empty">No matches found. Try &quot;resume&quot;, &quot;education&quot;, or &quot;trajectory&quot;.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={idx === activeIndex}
                className={`palette-item${idx === activeIndex ? ' is-active' : ''}`}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => {
                  item.run();
                  onClose();
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div className="palette-item-title">{item.title}</div>
                  <div className="palette-item-sub">{item.subtitle}</div>
                </div>
                <span className="palette-item-tag">{item.tag}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
