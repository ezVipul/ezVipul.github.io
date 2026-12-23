import { portfolio } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">Education &amp; Journey</span>
            <h2 id="education-heading" className="section-title" style={{ marginTop: '0.75rem' }}>
              Academic foundation &amp; <em>early milestones</em>.
            </h2>
          </div>
          <p className="section-intro">
            My schooling from Dhanbad to starting engineering at GL Bajaj Institute of Technology
            and Management—plus space to track clubs, certificates, and internships ahead.
          </p>
        </div>

        <ol className="ledger reveal">
          {portfolio.experience.map((item) => (
            <li key={`${item.period}-${item.role}`} className="ledger-row">
              <div>
                <div className="ledger-period">{item.period}</div>
                <span className="ledger-kind">{item.kind}</span>
              </div>
              <div>
                <h3 className="ledger-role">{item.role}</h3>
                <p className="ledger-org">
                  {item.organization} · {item.location}
                </p>
                <ul className="ledger-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="proof-grid">
          <figure className="quote-card reveal">
            <blockquote className="quote-text">“{portfolio.testimonial.quote}”</blockquote>
            <figcaption className="quote-author">
              <strong>{portfolio.testimonial.author}</strong> — {portfolio.testimonial.role}
            </figcaption>
          </figure>

          <div className="recognition-card reveal reveal-delay-1">
            <span className="font-mono-meta" style={{ color: 'var(--accent-ink)' }}>
              Activities &amp; Milestones
            </span>
            <ul className="recognition-list">
              {portfolio.recognition.map((item) => (
                <li key={item.title} className="recognition-item">
                  <div className="recognition-item-head">
                    <span>{item.title}</span>
                    <span className="recognition-year tabular">{item.year}</span>
                  </div>
                  <p className="recognition-detail">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
