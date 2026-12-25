import { portfolio, type Project } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

interface WorkSectionProps {
  onSelectProject: (project: Project) => void;
}

export function WorkSection({ onSelectProject }: WorkSectionProps) {
  const isSingle = portfolio.projects.length === 1;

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
            College and personal builds across electronics and the web. Select a card for full details.
          </p>
        </div>

        <div className={`project-grid${isSingle ? ' is-single' : ''}`}>
          {portfolio.projects.map((project) => (
            <article
              key={project.id}
              className={`project-card reveal${isSingle ? ' is-featured' : ''}`}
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
                    className="btn btn-secondary"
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
