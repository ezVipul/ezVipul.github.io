import { portfolio } from '../data/portfolio';

export function AboutSection() {
  const { about } = portfolio;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">02 / System Overview</span>
          <h2 id="about-heading" className="section-title">
            Foundations in <em>code, circuits</em> &amp; web craft.
          </h2>
        </div>

        <div className="about-grid">
          <div className="reveal">
            <div className="about-prose">
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="studio-facts">
              {about.facts.map((fact) => (
                <div key={fact.label} className="fact-cell">
                  <dt className="fact-label">{fact.label}</dt>
                  <dd className="fact-value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="capabilities-list reveal reveal-delay-1" aria-label="Capabilities by module">
            {about.capabilities.map((group) => (
              <div key={group.code} className="capability-group">
                <div className="capability-head">
                  <div>
                    <h3 className="capability-title">{group.title}</h3>
                    <p className="capability-note">{group.note}</p>
                  </div>
                  <span className="font-mono-meta" style={{ color: 'var(--accent)' }}>
                    {group.code}
                  </span>
                </div>
                <ul className="capability-items">
                  {group.items.map((item) => (
                    <li key={item} className="capability-chip">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
