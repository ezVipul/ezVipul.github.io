import { portfolio } from '../data/portfolio';
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenShortcuts: () => void;
}

export function ContactFooter({ copied, onCopyEmail, onOpenShortcuts }: ContactFooterProps) {
  const { profile, socials } = portfolio;
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="contact-band" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <span className="eyebrow">Contact</span>
            <h2 id="contact-heading" className="contact-headline" style={{ marginTop: '0.75rem' }}>
              Let’s <em>connect</em>.
            </h2>
            <p className="contact-copy">
              Feel free to reach out for collaborations, student projects, or just to say hello.
            </p>
            <div className="contact-actions">
              <button
                type="button"
                className={`btn btn-cta${copied ? ' btn-copy-success' : ''}`}
                onClick={onCopyEmail}
              >
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{copied ? 'Copied' : 'Copy Email'}</span>
              </button>

              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                Send Email
                <ArrowUpRightIcon size={13} />
              </a>

              <a
                href={profile.resumeUrl}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                Resume
                <ArrowUpRightIcon size={13} />
              </a>
            </div>
          </div>

          <div className="contact-card hud-frame reveal reveal-delay-1">
            <span className="hud-corner hud-corner-tl" aria-hidden="true" />
            <span className="hud-corner hud-corner-tr" aria-hidden="true" />
            <span className="hud-corner hud-corner-bl" aria-hidden="true" />
            <span className="hud-corner hud-corner-br" aria-hidden="true" />

            <span className="font-mono-meta" style={{ color: 'var(--accent)' }}>
              Links
            </span>
            <ul className="social-list">
              {socials.map((social) => {
                const isNewTab = social.href.startsWith('http') || social.href.endsWith('.html');
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="social-row"
                      target={isNewTab ? '_blank' : undefined}
                      rel={isNewTab ? 'noopener noreferrer' : undefined}
                    >
                      <span>{social.label}</span>
                      <span className="social-handle">
                        {social.handle}
                        <ArrowUpRightIcon size={12} />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="footer-bar">
          <span>© {currentYear} {profile.name}</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.1rem', flexWrap: 'wrap' }}>
            <button type="button" className="footer-shortcut-link" onClick={onOpenShortcuts}>
              Shortcuts (?)
            </button>
            <a href="#top" className="footer-back-top">
              <span>Back to top</span>
              <ArrowUpIcon size={12} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
