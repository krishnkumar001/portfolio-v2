import { Briefcase, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionAnim } from './SectionAnim';

export function Experience() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="experience" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <SectionAnim kind="experience" />
            Work Experience
          </span>
          <h2 className="section-title">Professional Career Journey</h2>
          <p className="section-subtitle">
            2 years 6 months of production mobile engineering plus a 5-month front-end internship
            shipping apps on Google Play and the Apple App Store.
          </p>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-marker">
                <Briefcase size={15} />
              </div>

              <div className="timeline-card">
                <div className="timeline-top">
                  <div>
                    <div className="timeline-title-row">
                      <h3 className="timeline-role">{item.role}</h3>
                      <span className="employment-badge">{item.employmentType}</span>
                    </div>
                    <p className="timeline-org">
                      {item.organization} ·{' '}
                      <span className="timeline-location">
                        <MapPin size={13} /> {item.location}
                      </span>
                    </p>
                  </div>
                  <span className="timeline-period">{item.period}</span>
                </div>

                <p className="timeline-summary">{item.summary}</p>

                <ul className="timeline-bullets">
                  {item.achievements.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <div className="tech-tags">
                  {item.tech.map((t) => (
                    <span key={t} className="tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
