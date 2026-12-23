import { portfolio } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header section-header-split reveal">
          <div>
            <span className="eyebrow">Education</span>
            <h2 id="education-heading" className="section-title" style={{ marginTop: '0.65rem' }}>
              Academic <em>background</em>.
            </h2>
          </div>
          <p className="section-intro">
            My schooling from Dhanbad through starting B.Tech in Electronics and Communication
            Engineering at GL Bajaj Institute of Technology and Management.
          </p>
        </div>

        <ol className="ledger reveal">
          {portfolio.education.map((item) => (
            <li key={`${item.level}-${item.organization}`} className="ledger-row">
              <div>
                <div className="ledger-period">{item.period}</div>
                <span className="ledger-kind">{item.level}</span>
              </div>
              <div>
                <h3 className="ledger-role">{item.role}</h3>
                <p className="ledger-org">
                  {item.organization} · {item.location}
                </p>
                <ul className="ledger-bullets">
                  {item.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
