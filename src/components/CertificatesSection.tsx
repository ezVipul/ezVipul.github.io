import { useMemo, useState } from 'react';
import { portfolio } from '../data/portfolio';
import { ArrowUpRightIcon } from './Icons';

type CertFilter = 'All' | 'Hackathons' | 'Courses & Workshops';

export function CertificatesSection() {
  const [filter, setFilter] = useState<CertFilter>('All');

  const hackathonsCount = useMemo(
    () => portfolio.certificates.filter((c) => c.category === 'Hackathon').length,
    [],
  );
  const learningCount = portfolio.certificates.length - hackathonsCount;

  const filtered = useMemo(() => {
    if (filter === 'Hackathons') {
      return portfolio.certificates.filter((c) => c.category === 'Hackathon');
    }
    if (filter === 'Courses & Workshops') {
      return portfolio.certificates.filter((c) => c.category !== 'Hackathon');
    }
    return portfolio.certificates;
  }, [filter]);

  return (
    <section id="certificates" className="section" aria-labelledby="certificates-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">Certificates</span>
            <h2 id="certificates-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Hackathons, courses &amp; <em>workshops</em>.
            </h2>
          </div>
          <p className="section-intro">
            Verified certificates I have earned so far. Select any card to open the original file.
          </p>
        </div>

        <div className="cert-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter certificates">
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'All'}
              className={`filter-tab${filter === 'All' ? ' is-active' : ''}`}
              onClick={() => setFilter('All')}
            >
              All ({portfolio.certificates.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'Hackathons'}
              className={`filter-tab${filter === 'Hackathons' ? ' is-active' : ''}`}
              onClick={() => setFilter('Hackathons')}
            >
              Hackathons ({hackathonsCount})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'Courses & Workshops'}
              className={`filter-tab${filter === 'Courses & Workshops' ? ' is-active' : ''}`}
              onClick={() => setFilter('Courses & Workshops')}
            >
              Courses &amp; Workshops ({learningCount})
            </button>
          </div>
        </div>

        <div className="cert-grid">
          {filtered.map((cert) => (
            <article key={cert.id} className="cert-card">
              <div className="cert-head">
                <span className="cert-badge">{cert.category}</span>
                {cert.date && <span className="cert-date tabular">{cert.date}</span>}
              </div>

              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>

              {(cert.team || cert.credentialId) && (
                <div className="cert-meta">
                  {cert.team && <span>{cert.team}</span>}
                  {cert.credentialId && <span className="cert-id">ID: {cert.credentialId}</span>}
                </div>
              )}

              <div className="cert-footer">
                <a
                  href={cert.fileUrl}
                  className="cert-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View Certificate</span>
                  <ArrowUpRightIcon size={13} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
