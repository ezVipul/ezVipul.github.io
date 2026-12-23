import type { MouseEvent } from 'react';
import { portfolio, type SocialLink } from '../data/portfolio';
import { ArrowUpIcon, ArrowUpRightIcon, CheckIcon, CopyIcon } from './Icons';

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onPlaceholderLink: (label: string) => void;
}

export function ContactFooter({
  copied,
  onCopyEmail,
  onPlaceholderLink,
}: ContactFooterProps) {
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
            <span className="eyebrow">Get in Touch</span>
            <h2 id="contact-heading" className="contact-headline" style={{ marginTop: '0.85rem' }}>
              Let’s build something <em>useful together</em>.
            </h2>
            <p className="contact-copy">
              I’m always happy to connect about learning projects, hackathons, student
              collaborations, and future software engineering internship opportunities.
            </p>
            <div className="contact-actions">
              <button
                type="button"
                className={`btn btn-primary${copied ? ' btn-copy-success' : ''}`}
                onClick={onCopyEmail}
              >
                {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
                <span>{copied ? 'Copied to clipboard' : 'Copy email address'}</span>
              </button>

              <a href={`mailto:${profile.email}`} className="btn btn-secondary">
                Open mail app
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>

          <div className="contact-card reveal reveal-delay-1">
            <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
              Elsewhere on the web
            </span>
            <ul className="social-list">
              {socials.map((social) => {
                const isExternal = social.href.startsWith('http');
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      className="social-row"
                      target={isExternal || social.href.endsWith('.html') || social.href.endsWith('.pdf') ? '_blank' : undefined}
                      rel={isExternal || social.href.endsWith('.html') || social.href.endsWith('.pdf') ? 'noopener noreferrer' : undefined}
                      onClick={(event) => handleSocialClick(event, social)}
                    >
                      <span>{social.label}</span>
                      <span className="social-handle" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                        {social.handle}
                        <ArrowUpRightIcon size={13} />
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
            © {currentYear} {profile.name} · {profile.location}
          </span>
          <a href="#top" className="footer-back-top">
            <span>Back to top</span>
            <ArrowUpIcon size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
