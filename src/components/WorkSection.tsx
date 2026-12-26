import { useMemo, useState, type MouseEvent } from 'react';
import { portfolio, type Project } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

type ProjectFilter = 'All' | 'Hardware' | 'Web';

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [filter, setFilter] = useState<ProjectFilter>('All');

  const filtered = useMemo(() => {
    if (filter === 'Hardware') {
      return portfolio.projects.filter((p) => p.category.toLowerCase().includes('ece'));
    }
    if (filter === 'Web') {
      return portfolio.projects.filter((p) => p.category === 'Web');
    }
    return portfolio.projects;
  }, [filter]);

  const handleTiltMove = (event: MouseEvent<HTMLElement>) => {
    if (window.matchMedia('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    const rotX = (0.5 - py) * 5;
    const rotY = (px - 0.5) * 5;
    card.style.setProperty('--rx', `${rotX.toFixed(2)}deg`);
    card.style.setProperty('--ry', `${rotY.toFixed(2)}deg`);
    card.style.setProperty('--gx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--gy', `${(py * 100).toFixed(1)}%`);
  };

  const handleTiltLeave = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget;
    card.style.setProperty('--rx', '0deg');
    card.style.setProperty('--ry', '0deg');
  };

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">Projects</span>
            <h2 id="work-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              What I’ve <em>built</em>.
            </h2>
          </div>
          <p className="section-intro">
            College and personal builds across electronics and the web. Hover cards or select one
            for full details and diagrams.
          </p>
        </div>

        <div className="cert-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects">
            {(['All', 'Hardware', 'Web'] as ProjectFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                className={`filter-tab${filter === tab ? ' is-active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="font-mono-meta" style={{ color: 'var(--ink-subtle)' }}>
            {filtered.length} shown
          </span>
        </div>

        <div className={`project-grid${filtered.length === 1 ? ' is-single' : ''}`}>
          {filtered.map((project) => (
            <article
              key={`${filter}-${project.id}`}
              className={`project-card tilt-card${filtered.length === 1 ? ' is-featured' : ''}`}
              onMouseMove={handleTiltMove}
              onMouseLeave={handleTiltLeave}
            >
              <button
                type="button"
                className="project-media-btn"
                onClick={() => onSelectProject(project)}
                aria-label={`View details for ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={960}
                  height={720}
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="project-body">
                <div className="project-meta-line">
                  <span>
                    {project.category} · {project.year}
                  </span>
                  <span className="project-badge">{project.badge}</span>
                </div>

                <h3 className="project-title">
                  <button type="button" onClick={() => onSelectProject(project)}>
                    {project.title}
                  </button>
                </h3>

                <p className="project-summary">{project.summary}</p>

                <div className="project-outcome">
                  <span className="project-outcome-label">{project.highlightLabel}</span>
                  <span>{project.highlightText}</span>
                </div>

                <ul className="project-tags" aria-label="Tools used">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-cta-row">
                  <button
                    type="button"
                    className="btn btn-cta"
                    onClick={() => onSelectProject(project)}
                  >
                    View Details
                    <ArrowUpRightIcon size={13} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
