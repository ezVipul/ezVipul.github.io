import { useMemo, useState } from 'react';
import { portfolio, type Project, type ProjectCategory } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Web', 'ECE / Systems', 'Templates'];

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return portfolio.projects;
    return portfolio.projects.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">01 / Projects &amp; Build Log</span>
            <h2 id="work-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Shipped work &amp; <em>upcoming slots</em>.
            </h2>
          </div>
          <p className="section-intro">
            Slot 01 documents this live deployed site. Slots 02–04 are structured blueprints ready
            to swap with your upcoming ECE hardware, C/Python, and web builds.
          </p>
        </div>

        <div className="work-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((category) => {
              const isActive = category === selectedCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(category)}
                >
                  [ {category} ]
                </button>
              );
            })}
          </div>
          <span className="work-count tabular" aria-live="polite">
            {filteredProjects.length} / {portfolio.projects.length} NODES
          </span>
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <article key={`${selectedCategory}-${project.id}`} className="project-card">
              <button
                type="button"
                className="project-media-btn"
                onClick={() => onSelectProject(project)}
                aria-label={`Inspect ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={1200}
                  height={900}
                  loading="lazy"
                  decoding="async"
                />
              </button>

              <div className="project-body">
                <div className="project-meta-line">
                  <span>
                    {project.index} // {project.category} · {project.year}
                  </span>
                  <span
                    className={`project-badge${project.isSample ? ' project-badge-sample' : ''}`}
                  >
                    {project.code}
                  </span>
                </div>

                <h3 className="project-title">
                  <button type="button" onClick={() => onSelectProject(project)}>
                    {project.title}
                  </button>
                </h3>

                <p className="project-summary">{project.summary}</p>

                <div className="project-outcome">
                  <span className="project-outcome-label">{project.outcomeHeadline}</span>
                  <span>{project.outcomeDetail}</span>
                </div>

                <ul className="project-tags" aria-label="Stack">
                  {project.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>

                <div className="project-cta-row">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onSelectProject(project)}
                  >
                    [ INSPECT_NODE ]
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
