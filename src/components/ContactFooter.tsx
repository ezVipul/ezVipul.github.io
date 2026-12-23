import type { MouseEvent } from 'react';
import { portfolio, type SocialLink } from '../data/portfolio';
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onPlaceholderLink: (label: string) => void;
}

export function ContactFooter({ copied, onCopyEmail, onPlaceholderLink }: ContactFooterProps) {
  const { profile, socials } = portfolio;
  const currentYear = new Date().getFullYear();

  const handleSocialClick = (event: MouseEvent<HTMLAnchorElement>, social: SocialLink) => {
    if (social.isPlaceholder) {
      event.preventDefault();
      onPlaceholderLink(social.label);
    }
  };

  return (
    <footer id="contact" className="contact-band" aria-labelledby="contact-heading">
      <div className="container">
        <div className="contact-grid">
          <div className="reveal">
            <span className="eyebrow">04 / Signal Endpoint</span>
            <h2 id="contact-heading" className="contact-headline" style={{ marginTop: '0.75rem' }}>
              Let’s build &amp; <em>learn together</em>.
            </h2>
            <p className="contact-copy">
              Open to student collaborations, hackathons, open-source projects, and future software
              or ECE internship opportunities.
            </p>
            <div className="contact-actions">
              <button
                type="button"
                className={`btn btn-primary${copied ? ' btn-copy-success' : ''}`}
                onClick={onCopyEmail}
              >
                {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                <span>{copied ? '[ COPIED ]' : '[ COPY_EMAIL ]'}</span>
              </button>

              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                [ OPEN_MAIL ]
                <ArrowUpRightIcon size={13} />
              </a>

              <a
                href={profile.resumeUrl}
                className="btn btn-ghost"
                target="_blank"
                rel="noopener noreferrer"
              >
                [ RESUME_PDF ]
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
              EXTERNAL_NODES
            </span>
            <ul className="social-list">
              {socials.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="social-row"
                      target={isExternal || social.href.endsWith('.html') ? '_blank' : undefined}
                      rel={isExternal || social.href.endsWith('.html') ? 'noopener noreferrer' : undefined}
                      onClick={(event) => handleSocialClick(event, social)}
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
          <span>
            © {currentYear} {profile.name} // {profile.systemId}
          </span>
          <a href="#top" className="footer-back-top">
            <span>[ RETURN_TOP ]</span>
            <ArrowUpIcon size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
}
