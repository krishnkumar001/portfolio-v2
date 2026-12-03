import { useState } from 'react';
import { Award, Code2, Cpu, GitBranch, Globe, Sparkles } from 'lucide-react';
import { CERTIFICATIONS, PROFILE, SKILL_GROUPS, STATS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { SectionAnim } from './SectionAnim';

export function About() {
  const { ref, isVisible } = useScrollReveal();
  const [selectedGroup, setSelectedGroup] = useState(0);
  const currentGroup = SKILL_GROUPS[selectedGroup];

  return (
    <section id="about" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <SectionAnim kind="about" />
            About &amp; Capabilities
          </span>
          <h2 className="section-title">Production mobile engineering across Android &amp; iOS.</h2>
          <p className="section-subtitle">{PROFILE.bio}</p>
        </div>

        <div className="bento-stats">
          {STATS.map((stat) => (
            <div key={stat.label} className="bento-stat-card">
              <span className="bento-stat-value">{stat.value}</span>
              <span className="bento-stat-label">{stat.label}</span>
              <span className="bento-stat-detail">{stat.detail}</span>
            </div>
          ))}
        </div>

        <div className="skills-panel">
          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_GROUPS.map((group, idx) => (
              <button
                key={group.category}
                type="button"
                role="tab"
                aria-selected={selectedGroup === idx}
                onClick={() => setSelectedGroup(idx)}
                className={`skills-tab ${selectedGroup === idx ? 'is-active' : ''}`}
              >
                {idx === 0 && <Code2 size={16} />}
                {idx === 1 && <Cpu size={16} />}
                {idx === 2 && <GitBranch size={16} />}
                {idx === 3 && <Sparkles size={16} />}
                <span>{group.category}</span>
                <span className="skills-tab-count">{group.items.length}</span>
              </button>
            ))}
          </div>

          <div className="skills-content">
            <p className="skills-description">{currentGroup.description}</p>
            <div className="skills-grid">
              {currentGroup.items.map((skill) => (
                <div key={`${currentGroup.category}-${skill.name}`} className="skill-card">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-level">{skill.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="credentials-grid">
          <div className="credential-card">
            <div className="credential-header">
              <Award size={17} />
              <h3>Certifications</h3>
            </div>
            <ul className="cert-list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert.title} className="cert-item">
                  <span className="cert-title">{cert.title}</span>
                  <span className="cert-issuer">{cert.issuer}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="credential-card">
            <div className="credential-header">
              <Globe size={17} />
              <h3>Languages</h3>
            </div>
            <div className="lang-list">
              {PROFILE.languages.map((lang) => (
                <div key={lang} className="lang-pill">
                  {lang}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
