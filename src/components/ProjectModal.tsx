import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { CheckCircle2, Download, ExternalLink, Mail, Smartphone, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import type { ProjectItem } from '../types/portfolio';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  return createPortal(
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="project-badge" style={{ color: project.accent, borderColor: project.accent }}>
              {project.category} · {project.year}
            </span>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <p className="modal-description">{project.description}</p>

        <div className="modal-metrics">
          {project.metrics.map((metric) => (
            <div key={metric.label} className="modal-metric-box">
              <span className="modal-metric-val">{metric.value}</span>
              <span className="modal-metric-lbl">{metric.label}</span>
            </div>
          ))}
        </div>

        <div className="modal-section">
          <h4>Engineering Highlights</h4>
          <ul className="modal-highlights">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-section">
          <h4>Tech Stack</h4>
          <div className="tech-tags">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {!project.playStoreUrl && !project.appStoreUrl && project.availabilityNote && (
          <p className="modal-store-note">{project.availabilityNote}</p>
        )}

        <div className="modal-actions">
          {project.playStoreUrl && (
            <a
              href={project.playStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Smartphone size={16} />
              <span>Google Play Store</span>
              <ExternalLink size={14} />
            </a>
          )}
          {project.appStoreUrl && (
            <a
              href={project.appStoreUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <Smartphone size={16} />
              <span>Apple App Store (iOS)</span>
              <ExternalLink size={14} />
            </a>
          )}
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="btn btn-secondary"
          >
            <Download size={16} />
            <span>Resume</span>
          </a>
          <a href="#contact" onClick={onClose} className="btn btn-ghost">
            <Mail size={16} />
            <span>Contact</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
