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
        id: 'mode-neural',
        title: 'Switch to [ NEURAL_MAP ]',
        subtitle: 'Interactive constellation graph of nodes & links',
        tag: 'VIEW',
        run: () => onChangeView('neural'),
      },
      {
        id: 'mode-standard',
        title: 'Switch to [ STANDARD_VIEW ]',
        subtitle: 'Scannable editorial engineering portfolio',
        tag: 'VIEW',
        run: () => onChangeView('standard'),
      },
      {
        id: 'action-copy-email',
        title: 'Copy email address',
        subtitle: portfolio.profile.email,
        tag: 'ACTION',
        run: onCopyEmail,
      },
      {
        id: 'action-resume',
        title: 'Open Printable Resume (A4)',
        subtitle: 'ModernCV single-page layout (/resume.html)',
        tag: 'LINK',
        run: () => window.open(portfolio.profile.resumeUrl, '_blank', 'noopener,noreferrer'),
      },
    ];

    const sections: CommandItem[] = portfolio.nav.map((navItem) => ({
      id: `sec-${navItem.id}`,
      title: `Jump to ${navItem.label}`,
      subtitle: `Section #${navItem.id}`,
      tag: 'SECTION',
      run: () => onNavigateSection(navItem.id),
    }));

    const projects: CommandItem[] = portfolio.projects.map((project) => ({
      id: `proj-${project.id}`,
      title: project.title,
      subtitle: `${project.code} · ${project.stack.join(', ')}`,
      tag: 'BUILD',
      run: () => onOpenProject(project.id),
    }));

    const socials: CommandItem[] = portfolio.socials
      .filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn')
      .map((social) => ({
        id: `soc-${social.label}`,
        title: `Open ${social.label}`,
        subtitle: social.handle,
        tag: 'EXT',
        run: () => window.open(social.href, '_blank', 'noopener,noreferrer'),
      }));

    return [...base, ...sections, ...projects, ...socials];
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
      <div className="palette-panel" role="dialog" aria-modal="true" aria-label="Command search">
        <div className="palette-input-row">
          <span className="palette-prompt">&gt;_</span>
          <input
            ref={inputRef}
            type="text"
            className="palette-input"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects, education, skills, resume, links..."
            aria-label="Search portfolio commands"
          />
          <button type="button" className="modal-close" onClick={onClose}>
            ESC
          </button>
        </div>

        <div className="palette-results" role="listbox">
          {filtered.length === 0 ? (
            <div className="palette-empty">NO_MATCHES_FOUND // TRY "RESUME", "ECE", OR "MAP"</div>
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
                <div>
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
