import { portfolio } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">03 / Education Ledger</span>
            <h2 id="education-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Academic path &amp; <em>milestones</em>.
            </h2>
          </div>
          <p className="section-intro">
            From Dhanbad to starting B.Tech ECE at GL Bajaj Institute of Technology and
            Management—with dedicated slots to record clubs, certifications, and internships ahead.
          </p>
        </div>

        <ol className="ledger reveal">
          {portfolio.education.map((item) => (
            <li key={item.code} className="ledger-row">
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

        <div className="recognition-grid reveal reveal-delay-1" aria-label="Milestones and activities">
          {portfolio.recognition.map((item) => (
            <article key={item.title} className="recognition-tile">
              <div className="recognition-head">
                <span>{item.title}</span>
                <span className="recognition-year tabular">{item.year}</span>
              </div>
              <p className="recognition-detail">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
