import { useMemo, useState } from 'react';
import { portfolio, type Project, type ProjectCategory } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = ['All', 'Full-Stack', 'Product / UI', 'Systems'];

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
            <span className="eyebrow">Selected Work</span>
            <h2 id="work-heading" className="section-title" style={{ marginTop: '0.75rem' }}>
              Case studies built with <em>real users</em> in mind.
            </h2>
          </div>
          <p className="section-intro">
            Each project starts from a concrete friction point—campus transit, offline study
            habits, lab debugging—and opens into a full write-up covering trade-offs,
            architecture, and measured outcomes.
          </p>
        </div>

        <div className="work-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by discipline">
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
                  {category}
                </button>
              );
            })}
          </div>
          <span className="work-count" aria-live="polite">
            Showing {filteredProjects.length} of {portfolio.projects.length} projects
          </span>
        </div>

        <div className="project-list">
          {filteredProjects.map((project, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={`${selectedCategory}-${project.id}`}
                className={`project-card project-card-enter${isReversed ? ' is-reversed' : ''}`}
              >
                <button
                  type="button"
                  className="project-media-btn"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Open case study for ${project.title}`}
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
                    <span className="project-index">{project.index}</span>
                    <span>{project.category}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                    <span>·</span>
                    <span>{project.role}</span>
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

                  <ul className="project-tags" aria-label="Technologies used">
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
                      Read case study
                      <ArrowUpRightIcon size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
