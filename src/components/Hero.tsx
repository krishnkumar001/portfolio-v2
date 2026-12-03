import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  GitBranch,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { PROFILE } from '../data/portfolioData';
import { CuteRobo } from './CuteRobo';

export function Hero() {
  const { theme, toggleTheme } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked.
    }
  };

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="status-pill">
            <span className="status-dot" />
            <span>{PROFILE.availability}</span>
          </div>

          <div className="hero-role-rotator">
            <Sparkles size={14} />
            <span>{PROFILE.roles[roleIndex]}</span>
          </div>

          <h1 className="hero-title">
            Hi, I&apos;m <span className="gradient-text">{PROFILE.name}</span> - crafting mobile
            apps that scale.
          </h1>

          <p className="hero-subtitle">{PROFILE.tagline}</p>

          <div className="hero-cta-row">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="btn btn-primary btn-resume-robo"
            >
              <CuteRobo size={22} />
              <span>Download Resume</span>
              <Download size={15} />
            </a>
            <a
              href={PROFILE.coverLetterUrl}
              download={PROFILE.coverLetterFileName}
              className="btn btn-secondary"
            >
              <Download size={16} />
              <span>Cover Letter</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span>View Projects</span>
              <ArrowRight size={16} />
            </a>
            <button type="button" className="btn btn-ghost" onClick={handleCopyEmail}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              <span>{copied ? 'Email Copied' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="hero-meta-row">
            <span className="meta-item">
              <MapPin size={14} />
              {PROFILE.location}
            </span>
            <div className="social-pills">
              {PROFILE.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="social-pill"
                >
                  {social.label === 'GitHub' ? (
                    <GitBranch size={14} />
                  ) : social.label === 'Email' ? (
                    <Mail size={14} />
                  ) : social.label === 'Phone' ? (
                    <Phone size={14} />
                  ) : (
                    <ExternalLink size={14} />
                  )}
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <aside className="hero-card" aria-label="Developer profile specification">
          <div className="hero-card-header">
            <div className="window-dots">
              <span />
              <span />
              <span />
            </div>
            <span className="hero-card-filename">
              <Terminal size={13} />
              krishna.profile.ts
            </span>
            <button
              type="button"
              className="mini-theme-chip"
              onClick={toggleTheme}
              title="Toggle theme mode"
            >
              {theme === 'dark' ? 'DARK MODE' : 'WHITE MODE'}
            </button>
          </div>

          <pre className="hero-code-block">
            <code>
              <span className="tok-kw">export const</span>{' '}
              <span className="tok-id">developer</span> = {'{\n'}
              {'  '}name: <span className="tok-str">'{PROFILE.name}'</span>,{'\n'}
              {'  '}role: <span className="tok-str">'React Native Developer'</span>,{'\n'}
              {'  '}platforms: [<span className="tok-str">'Android'</span>,{' '}
              <span className="tok-str">'iOS'</span>, <span className="tok-str">'Web'</span>],{'\n'}
              {'  '}stack: [<span className="tok-str">'TypeScript'</span>,{' '}
              <span className="tok-str">'Node.js'</span>, <span className="tok-str">'Python'</span>],
              {'\n'}
              {'  '}theme: <span className="tok-str">'{theme}'</span>,{'\n'}
              {'  '}status: <span className="tok-ok">'ready_to_ship'</span>,{'\n'}
              {'}'};
            </code>
          </pre>

          <div className="hero-card-footer">
            <div className="mini-metric">
              <span className="mini-metric-label">Flagship App</span>
              <span className="mini-metric-val">Namma Ooru Taxi (10K+)</span>
            </div>
            <div className="mini-metric">
              <span className="mini-metric-label">Resume PDF</span>
              <a
                href={PROFILE.resumeUrl}
                download={PROFILE.resumeFileName}
                className="mini-metric-link"
              >
                Download CV ↓
              </a>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
