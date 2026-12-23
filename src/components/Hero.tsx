import { portfolio } from '../data/portfolio';
import { ArrowRightIcon, CheckIcon, CopyIcon } from './Icons';

interface HeroProps {
  copied: boolean;
  onCopyEmail: () => void;
}

export function Hero({ copied, onCopyEmail }: HeroProps) {
  const { profile } = portfolio;

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="availability-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-title">
            {profile.headlineLead} <em>{profile.headlineEmphasis}</em> {profile.headlineTail}
          </h1>

          <p className="hero-lead">{profile.valueProp}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              Explore selected work
              <ArrowRightIcon size={15} />
            </a>

            <button
              type="button"
              className="btn btn-ghost"
              onClick={onCopyEmail}
              aria-label={`Copy email address ${profile.email}`}
            >
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              <span>{copied ? 'Email copied' : profile.email}</span>
            </button>
          </div>

          <div className="hero-meta-row" aria-label="Quick profile details">
            <span className="hero-meta-item">
              <strong>{profile.degree}</strong> · {profile.focus}
            </span>
            <span className="hero-meta-item">
              {profile.location} · {profile.timezone}
            </span>
          </div>
        </div>

        <figure className="hero-figure">
          <div className="hero-frame">
            <img
              src={profile.portrait}
              alt={profile.portraitAlt}
              width={400}
              height={400}
              decoding="async"
            />
          </div>
          <figcaption className="hero-caption">
            <span>{profile.portraitCaption}</span>
            <span className="hero-caption-accent">{profile.shippedCount}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
