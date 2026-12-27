import { useEffect, useState, type MouseEvent } from 'react';
import { portfolio } from '../data/portfolio';
import { Esp32DemoWidget } from './Esp32DemoWidget';
import { ArrowRightIcon, CheckIcon, CopyIcon, NodesIcon } from './Icons';

interface HeroProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenMap: () => void;
}

function getIstTime(): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'IST';
  }
}

export function Hero({ copied, onCopyEmail, onOpenMap }: HeroProps) {
  const { profile } = portfolio;
  const [rightTab, setRightTab] = useState<'portrait' | 'demo'>('portrait');
  const [istTime, setIstTime] = useState<string>(getIstTime);
  const [spot, setSpot] = useState({ x: 50, y: 35 });

  useEffect(() => {
    const id = window.setInterval(() => setIstTime(getIstTime()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      id="top"
      className="hero"
      aria-label="Introduction"
      onMouseMove={handleMouseMove}
      style={{ ['--spot-x' as string]: `${spot.x}%`, ['--spot-y' as string]: `${spot.y}%` }}
    >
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
            <a href="#work" className="btn btn-cta">
              View Projects
              <ArrowRightIcon size={13} />
            </a>

            <button type="button" className="btn btn-secondary" onClick={onOpenMap}>
              <NodesIcon size={13} />
              Career Trajectory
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
              <dt>Local Time</dt>
              <dd className="tabular">
                {profile.location} · <strong>{istTime}</strong>{' '}
                <span className="pulse-underscore" aria-hidden="true" />
              </dd>
            </div>
          </dl>
        </div>

        <figure className="hero-figure">
          <div className="hero-card-tabs" role="tablist" aria-label="Hero showcase switch">
            <button
              type="button"
              role="tab"
              aria-selected={rightTab === 'portrait'}
              className={`hero-tab-btn${rightTab === 'portrait' ? ' is-active' : ''}`}
              onClick={() => setRightTab('portrait')}
            >
              Portrait
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={rightTab === 'demo'}
              className={`hero-tab-btn${rightTab === 'demo' ? ' is-active' : ''}`}
              onClick={() => setRightTab('demo')}
            >
              Try ESP32 Demo
            </button>
          </div>

          <div className="portrait-panel hud-frame">
            <span className="hud-corner hud-corner-tl" aria-hidden="true" />
            <span className="hud-corner hud-corner-tr" aria-hidden="true" />
            <span className="hud-corner hud-corner-bl" aria-hidden="true" />
            <span className="hud-corner hud-corner-br" aria-hidden="true" />

            {rightTab === 'portrait' ? (
              <>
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
              </>
            ) : (
              <Esp32DemoWidget />
            )}
          </div>

          <div className="portrait-trigger-row">
            <button type="button" className="btn btn-secondary" onClick={onOpenMap}>
              Explore Career Trajectory
              <ArrowRightIcon size={13} />
            </button>
          </div>
        </figure>
      </div>
    </section>
  );
}
