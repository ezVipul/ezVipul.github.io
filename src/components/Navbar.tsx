import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';

export type ViewMode = 'standard' | 'neural';

interface NavbarProps {
  activeSection: string;
  viewMode: ViewMode;
  onChangeView: (mode: ViewMode) => void;
  onOpenPalette: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  viewMode,
  onChangeView,
  onOpenPalette,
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
              aria-label="Open command search (Ctrl+K)"
            >
              <span>&gt;</span>
              <span className="pulse-underscore" aria-hidden="true" />
              <span className="search-label-full">SEARCH_PORTFOLIO</span>
              <span className="search-label-short">SEARCH</span>
              <span className="search-kbd">CTRL+K</span>
            </button>
          </div>

          <div className="mode-switcher" role="group" aria-label="Portfolio view mode">
            <button
              type="button"
              className={`mode-btn${viewMode === 'neural' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'neural'}
              onClick={() => onChangeView('neural')}
            >
              [ NEURAL_MAP ]
            </button>
            <button
              type="button"
              className={`mode-btn${viewMode === 'standard' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'standard'}
              onClick={() => onChangeView('standard')}
            >
              [ STANDARD_VIEW ]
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
                  [ {item.label} ]
                </button>
              ))}
            </nav>

            <a
              href={portfolio.profile.resumeUrl}
              className="nav-resume-chip"
              target="_blank"
              rel="noopener noreferrer"
            >
              [ RESUME_PDF ]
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

      {/* Compact mobile mode switcher strip */}
      <div className="mobile-mode-strip">
        <span>SYS: {portfolio.profile.systemId}</span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className={`mode-btn${viewMode === 'standard' ? ' is-active' : ''}`}
            style={{ padding: '0.2rem 0.5rem', fontSize: '0.62rem' }}
            onClick={() => onChangeView('standard')}
          >
            [ STD ]
          </button>
          <button
            type="button"
            className={`mode-btn${viewMode === 'neural' ? ' is-active' : ''}`}
            style={{ padding: '0.2rem 0.5rem', fontSize: '0.62rem' }}
            onClick={() => onChangeView('neural')}
          >
            [ MAP ]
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
              [ STANDARD_VIEW ]
            </button>
            <button
              type="button"
              className={`mode-btn${viewMode === 'neural' ? ' is-active' : ''}`}
              onClick={() => {
                onChangeView('neural');
                setMenuOpen(false);
              }}
            >
              [ NEURAL_MAP ]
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
                  <span>
                    {item.code} // {item.label}
                  </span>
                  <ArrowUpRightIcon size={14} />
                </button>
              </li>
            ))}
          </ul>

          <a
            href={portfolio.profile.resumeUrl}
            className="btn btn-primary"
            style={{ width: '100%' }}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            [ RESUME_PDF ]
            <ArrowUpRightIcon size={14} />
          </a>
        </nav>
      )}
    </>
  );
}
