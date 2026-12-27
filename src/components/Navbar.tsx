import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';

export type ViewMode = 'standard' | 'map';

interface NavbarProps {
  activeSection: string;
  viewMode: ViewMode;
  scrollProgress: number;
  onChangeView: (mode: ViewMode) => void;
  onOpenPalette: () => void;
  onOpenShortcuts: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  viewMode,
  scrollProgress,
  onChangeView,
  onOpenPalette,
  onOpenShortcuts,
  onNavigateSection,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="navbar">
        <div
          className="scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <div className="navbar-inner">
          <div className="nav-left">
            <a
              href="#top"
              className="brand-chip"
              aria-label={`${portfolio.profile.name} — Back to top`}
              onClick={(event) => {
                event.preventDefault();
                onChangeView('standard');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="brand-chip-dot" aria-hidden="true" />
              <span>{portfolio.profile.monogram}</span>
            </a>

            <button
              type="button"
              className="search-trigger"
              onClick={onOpenPalette}
              aria-label="Open quick search (Ctrl+K)"
            >
              <span className="pulse-underscore" aria-hidden="true" />
              <span>Search</span>
              <span className="search-kbd">Ctrl+K</span>
            </button>
          </div>

          <div className="mode-switcher" role="group" aria-label="View mode">
            <button
              type="button"
              className={`mode-btn${viewMode === 'map' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'map'}
              onClick={() => onChangeView('map')}
            >
              Career Trajectory
            </button>
            <button
              type="button"
              className={`mode-btn${viewMode === 'standard' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'standard'}
              onClick={() => onChangeView('standard')}
            >
              Overview
            </button>
          </div>

          <div className="nav-right">
            <nav className="nav-links-desktop" aria-label="Primary navigation">
              {portfolio.nav.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-bracket-link${viewMode === 'standard' && activeSection === item.id ? ' is-active' : ''}`}
                  onClick={() => onNavigateSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="nav-shortcut-btn"
              onClick={onOpenShortcuts}
              aria-label="Keyboard shortcuts (?)"
              title="Keyboard shortcuts (?)"
            >
              ?
            </button>

            <a
              href={portfolio.profile.resumeUrl}
              className="nav-resume-chip"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRightIcon size={12} />
            </a>

            <button
              type="button"
              className="nav-toggle"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <CloseIcon size={16} /> : <MenuIcon size={16} />}
            </button>
          </div>
        </div>
      </header>

      <div className="mobile-mode-strip">
        <span className="mobile-strip-name">{portfolio.profile.name}</span>
        <div className="mobile-strip-toggle">
          <button
            type="button"
            className={`mode-btn${viewMode === 'standard' ? ' is-active' : ''}`}
            onClick={() => onChangeView('standard')}
          >
            Overview
          </button>
          <button
            type="button"
            className={`mode-btn${viewMode === 'map' ? ' is-active' : ''}`}
            onClick={() => onChangeView('map')}
          >
            Career Trajectory
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav-drawer" className="nav-mobile-drawer" aria-label="Mobile navigation">
          <div className="nav-mobile-modes">
            <button
              type="button"
              className={`mode-btn${viewMode === 'standard' ? ' is-active' : ''}`}
              onClick={() => {
                onChangeView('standard');
                setMenuOpen(false);
              }}
            >
              Overview
            </button>
            <button
              type="button"
              className={`mode-btn${viewMode === 'map' ? ' is-active' : ''}`}
              onClick={() => {
                onChangeView('map');
                setMenuOpen(false);
              }}
            >
              Career Trajectory
            </button>
          </div>

          <ul className="nav-mobile-list">
            {portfolio.nav.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  className={`nav-mobile-link${viewMode === 'standard' && activeSection === item.id ? ' is-active' : ''}`}
                  style={{ width: '100%' }}
                  onClick={() => {
                    onNavigateSection(item.id);
                    setMenuOpen(false);
                  }}
                >
                  <span>{item.label}</span>
                  <ArrowUpRightIcon size={14} />
                </button>
              </li>
            ))}
          </ul>

          <a
            href={portfolio.profile.resumeUrl}
            className="btn btn-cta"
            style={{ width: '100%' }}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            View Resume
            <ArrowUpRightIcon size={14} />
          </a>
        </nav>
      )}
    </>
  );
}
