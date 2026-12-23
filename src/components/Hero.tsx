import { portfolio } from '../data/portfolio';
import { ArrowRightIcon, CheckIcon, CopyIcon, NodesIcon } from './Icons';

interface HeroProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenMap: () => void;
}

export function Hero({ copied, onCopyEmail, onOpenMap }: HeroProps) {
  const { profile } = portfolio;

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.badge}</span>
          </div>

          <p className="hero-name-kicker">
            <strong>{profile.name}</strong>
          </p>

          <h1 className="hero-title">
            {profile.headlineLead} <em>{profile.headlineEmphasis}</em> {profile.headlineTail}
          </h1>

          <p className="hero-lead">{profile.valueProp}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              View Projects
              <ArrowRightIcon size={13} />
            </a>

            <button type="button" className="btn btn-secondary" onClick={onOpenMap}>
              <NodesIcon size={13} />
              Open Map
            </button>

            <button
              type="button"
              className={`btn btn-ghost btn-email${copied ? ' btn-copy-success' : ''}`}
              onClick={onCopyEmail}
              aria-label={`Copy email address ${profile.email}`}
            >
              {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
              <span>{copied ? 'Email Copied' : profile.email}</span>
            </button>
          </div>

          <dl className="hero-terminal" aria-label="Profile summary">
            <div className="hero-terminal-line">
              <dt>Student</dt>
              <dd>{profile.degree}</dd>
            </div>
            <div className="hero-terminal-line">
              <dt>College</dt>
              <dd>{profile.college}</dd>
            </div>
            <div className="hero-terminal-line">
              <dt>Location</dt>
              <dd>
                {profile.location} · {profile.timezone}{' '}
                <span className="pulse-underscore" aria-hidden="true" />
              </dd>
            </div>
          </dl>
        </div>

        <figure className="hero-figure">
          <div className="portrait-panel hud-frame">
            <span className="hud-corner hud-corner-tl" aria-hidden="true" />
            <span className="hud-corner hud-corner-tr" aria-hidden="true" />
            <span className="hud-corner hud-corner-bl" aria-hidden="true" />
            <span className="hud-corner hud-corner-br" aria-hidden="true" />

            <div className="hero-frame">
              <img
                src={profile.portrait}
                alt={profile.portraitAlt}
                width={400}
                height={400}
                decoding="async"
              />
            </div>

            <figcaption className="portrait-meta">
              <span>{profile.portraitTag}</span>
              <span className="portrait-meta-accent">{profile.portraitStatus}</span>
            </figcaption>
          </div>

          <div className="portrait-trigger-row">
            <button type="button" className="btn btn-secondary" onClick={onOpenMap}>
              Explore Interactive Map
              <ArrowRightIcon size={13} />
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
