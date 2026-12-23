import { portfolio } from '../data/portfolio';
import { ArrowRightIcon, CheckIcon, CopyIcon, NodesIcon } from './Icons';

interface HeroProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenNeuralMap: () => void;
}

export function Hero({ copied, onCopyEmail, onOpenNeuralMap }: HeroProps) {
  const { profile } = portfolio;

  return (
    <section id="top" className="hero" aria-label="Introduction">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>

          <p className="hero-name-kicker">
            <strong>{profile.name}</strong> // {profile.roleLabel}
          </p>

          <h1 className="hero-title">
            {profile.headlineLead} <em>{profile.headlineEmphasis}</em> {profile.headlineTail}
          </h1>

          <p className="hero-lead">{profile.valueProp}</p>

          <div className="hero-actions">
            <a href="#work" className="btn btn-primary">
              [ EXPLORE_WORK ]
              <ArrowRightIcon size={13} />
            </a>

            <button type="button" className="btn btn-secondary" onClick={onOpenNeuralMap}>
              <NodesIcon size={13} />
              [ NEURAL_MAP ]
            </button>

            <button
              type="button"
              className={`btn btn-ghost${copied ? ' btn-copy-success' : ''}`}
              onClick={onCopyEmail}
              aria-label={`Copy email address ${profile.email}`}
            >
              {copied ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
              <span>{copied ? '[ COPIED ]' : profile.email}</span>
            </button>
          </div>

          <div className="hero-terminal" aria-label="System metadata">
            <div className="hero-terminal-line">
              <span>&gt;_</span> SYSTEM_ID: <strong>{profile.systemId}</strong>
            </div>
            <div className="hero-terminal-line">
              <span>&gt;_</span> INSTITUTE: <strong>{profile.focus}</strong>
            </div>
            <div className="hero-terminal-line">
              <span>&gt;_</span> NODE_ORIGIN: <strong>{profile.location} · {profile.timezone}</strong>{' '}
              <span className="pulse-underscore" aria-hidden="true" />
            </div>
          </div>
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
              <span className="portrait-meta-accent">● ONLINE</span>
            </figcaption>
          </div>

          <div className="portrait-trigger-row">
            <button type="button" className="btn btn-secondary" onClick={onOpenNeuralMap}>
              [ LAUNCH_INTERACTIVE_NODE_GRAPH ]
              <ArrowRightIcon size={13} />
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
