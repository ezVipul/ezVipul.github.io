import { useEffect, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from './Icons';

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
      <header className={`navbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a href="#top" className="brand" aria-label={`${portfolio.profile.name} — Back to top`}>
            <span>{portfolio.profile.monogram}</span>
            <span className="brand-dot" aria-hidden="true" />
            <span className="brand-note">{portfolio.profile.roleLabel}</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            <ul className="nav-links">
              {portfolio.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                    aria-current={activeSection === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={portfolio.profile.resumeUrl}
              className="btn btn-primary nav-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <ArrowUpRightIcon size={14} />
            </a>
          </nav>

          <button
            type="button"
            className="nav-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon size={17} /> : <MenuIcon size={17} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="nav-mobile-drawer"
          aria-label="Mobile navigation"
        >
          <ul className="nav-mobile-list">
            {portfolio.nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-mobile-link${activeSection === item.id ? ' is-active' : ''}`}
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRightIcon size={18} />
                </a>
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
            View Resume
            <ArrowUpRightIcon size={15} />
          </a>
        </nav>
      )}
    </>
  );
}
