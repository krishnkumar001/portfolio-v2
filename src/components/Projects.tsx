import { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Smartphone } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import type { ProjectCategory, ProjectItem } from '../types/portfolio';
import { ProjectModal } from './ProjectModal';
import { SectionAnim } from './SectionAnim';

const CATEGORIES: ProjectCategory[] = ['All', 'Mobile App', 'Full-Stack', 'Enterprise'];

export function Projects() {
  const { ref, isVisible } = useScrollReveal();
  const [category, setCategory] = useState<ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory = category === 'All' || project.category === category;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;
      const haystack = `${project.title} ${project.summary} ${project.tech.join(' ')}`.toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [category, query]);

  return (
    <section id="projects" className="section">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="section-header">
          <span className="section-eyebrow">
            <SectionAnim kind="projects" />
            Selected Work
          </span>
          <h2 className="section-title">Shipped Apps &amp; Case Studies</h2>
          <p className="section-subtitle">
            Click Google Play or App Store directly on any live app, or click a card to inspect full
            architecture notes and metrics.
          </p>
        </div>

        <div className="projects-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={category === cat}
                onClick={() => setCategory(cat)}
                className={`filter-pill ${category === cat ? 'is-active' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-box">
            <Search size={15} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search stack or project..."
              aria-label="Search projects"
            />
          </div>
        </div>

        {filteredProjects.length === 0 ? (
          <div className="empty-state">
            <p>No projects matched &quot;{query}&quot;.</p>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCategory('All');
                setQuery('');
              }}
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => setActiveProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveProject(project);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Inspect ${project.title}`}
              >
                <div className="project-card-top">
                  <span
                    className="project-badge"
                    style={{ borderColor: project.accent, color: project.accent }}
                  >
                    {project.category}
                  </span>
                  <span className="project-year">{project.year}</span>
                </div>

                <h3 className="project-title">{project.title}</h3>
                <p className="project-summary">{project.summary}</p>

                <div className="project-metrics-strip">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="project-metric-item">
                      <span className="project-metric-val">{metric.value}</span>
                      <span className="project-metric-lbl">{metric.label}</span>
                    </div>
                  ))}
                </div>

                <div className="store-link-row">
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="store-btn store-btn--android"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Smartphone size={14} />
                      <span>Google Play</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="store-btn store-btn--ios"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <Smartphone size={14} />
                      <span>App Store (iOS)</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}
                  {!project.playStoreUrl && !project.appStoreUrl && project.availabilityNote && (
                    <span className="store-status-note">{project.availabilityNote}</span>
                  )}
                </div>

                <div className="project-footer">
                  <div className="tech-tags">
                    {project.tech.slice(0, 4).map((item) => (
                      <span key={item} className="tech-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className="project-inspect">
                    Details <ArrowUpRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {activeProject && (
        <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      )}
    </section>
  );
}
