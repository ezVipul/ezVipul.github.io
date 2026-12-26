import { useMemo, useState } from 'react';
import { portfolio, type Certificate } from '../data/portfolio';
import { ArrowUpRightIcon, CheckIcon, CopyIcon, SearchIcon } from './Icons';

type CertFilter = 'All' | 'Hackathon' | 'Course' | 'Workshop';

interface CertificatesSectionProps {
  onPreviewCertificate: (cert: Certificate) => void;
  onNotify: (msg: string) => void;
}

export function CertificatesSection({ onPreviewCertificate, onNotify }: CertificatesSectionProps) {
  const [filter, setFilter] = useState<CertFilter>('All');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const counts = useMemo(() => {
    const map = { All: portfolio.certificates.length, Hackathon: 0, Course: 0, Workshop: 0 };
    portfolio.certificates.forEach((c) => {
      map[c.category] += 1;
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolio.certificates.filter((cert) => {
      const matchesCat = filter === 'All' || cert.category === filter;
      const matchesQuery =
        !q ||
        cert.title.toLowerCase().includes(q) ||
        cert.issuer.toLowerCase().includes(q) ||
        (cert.team && cert.team.toLowerCase().includes(q)) ||
        (cert.credentialId && cert.credentialId.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [filter, query]);

  const copyId = async (id: string) => {
    try {
      await navigator.clipboard.writeText(id);
      setCopiedId(id);
      onNotify(`Copied ID: ${id}`);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      onNotify(`ID: ${id}`);
    }
  };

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
            Filter, search, preview right inside the page, or copy any credential ID with one click.
          </p>
        </div>

        <div className="cert-toolbar reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter certificates">
            {(['All', 'Hackathon', 'Course', 'Workshop'] as CertFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`filter-tab${filter === cat ? ' is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat === 'All' ? `All (${counts.All})` : `${cat}s (${counts[cat]})`}
              </button>
            ))}
          </div>

          <label className="cert-search-box">
            <SearchIcon size={14} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search certificates..."
              aria-label="Search certificates"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="cert-empty">No certificates match &ldquo;{query}&rdquo;.</div>
        ) : (
          <div className="cert-grid">
            {filtered.map((cert) => (
              <article key={cert.id} className="cert-card">
                <div className="cert-head">
                  <span className={`cert-badge${cert.category === 'Hackathon' ? ' is-copper' : ''}`}>
                    {cert.category}
                  </span>
                  {cert.date && <span className="cert-date tabular">{cert.date}</span>}
                </div>

                <h3 className="cert-title">
                  <button type="button" onClick={() => onPreviewCertificate(cert)}>
                    {cert.title}
                  </button>
                </h3>
                <p className="cert-issuer">{cert.issuer}</p>

                {(cert.team || cert.credentialId) && (
                  <div className="cert-meta">
                    {cert.team && <span>{cert.team}</span>}
                    {cert.credentialId && (
                      <button
                        type="button"
                        className="cert-id-btn"
                        onClick={() => copyId(cert.credentialId!)}
                        title="Copy credential ID"
                      >
                        <span className="cert-id">ID: {cert.credentialId}</span>
                        {copiedId === cert.credentialId ? (
                          <CheckIcon size={12} />
                        ) : (
                          <CopyIcon size={12} />
                        )}
                      </button>
                    )}
                  </div>
                )}

                <div className="cert-footer">
                  <button
                    type="button"
                    className="cert-preview-btn"
                    onClick={() => onPreviewCertificate(cert)}
                  >
                    Preview
                  </button>
                  <a
                    href={cert.fileUrl}
                    className="cert-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open File</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
