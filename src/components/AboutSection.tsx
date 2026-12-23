import { portfolio } from '../data/portfolio';

export function AboutSection() {
  const { about } = portfolio;

  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">About</span>
          <h2 id="about-heading" className="section-title">
            A quick <em>introduction</em>.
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

          <div className="capabilities-list reveal reveal-delay-1" aria-label="Tools and focus">
            {about.skills.map((group) => (
              <div key={group.title} className="capability-group">
                <div className="capability-head">
                  <div>
                    <h3 className="capability-title">{group.title}</h3>
                    <p className="capability-note">{group.note}</p>
                  </div>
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
