import { Award, BookOpen, MapPin } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionAnim } from './SectionAnim';

export function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <SectionAnim kind="education" />
            Academic Background
          </span>
          <h2 className="section-title">Education & Schooling</h2>
          <p className="section-subtitle">
            Postgraduate and undergraduate Computer Science degrees along with higher secondary and
            secondary schooling in Bitherkad.
          </p>
        </div>

        <div className="education-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.id} className="education-card">
              <div className="education-card-top">
                <span className="education-level-pill">
                  <BookOpen size={13} />
                  {edu.level}
                </span>
                <span className="education-score-badge">
                  <Award size={13} />
                  {edu.score}
                </span>
              </div>

              <h3 className="education-degree">{edu.degree}</h3>
              <p className="education-institution">{edu.institution}</p>

              <div className="education-meta">
                <span className="education-meta-item">
                  <MapPin size={13} />
                  {edu.location}
                </span>
                {edu.period && <span className="education-period">{edu.period}</span>}
              </div>

              <ul className="education-highlights">
                {edu.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
