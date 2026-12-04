import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Copy, Download, Moon, Search, Sun, X } from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { PROFILE, PROJECTS } from '../data/portfolioData';

interface CommandPaletteProps {
  onClose: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  group: string;
  hint: string;
  run: () => void;
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const actions = useMemo<PaletteAction[]>(() => {
    const scrollTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return [
      {
        id: 'theme-toggle',
        label: theme === 'dark' ? 'Switch to White (Light) Theme' : 'Switch to Dark Theme',
        group: 'Appearance',
        hint: 'Theme',
        run: () => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
          onClose();
        },
      },
      {
        id: 'download-resume',
        label: 'Download Resume (PDF)',
        group: 'Quick Actions',
        hint: 'PDF',
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumeUrl;
          link.download = PROFILE.resumeFileName;
          document.body.appendChild(link);
          link.click();
          link.remove();
          onClose();
        },
      },
      {
        id: 'download-cover-letter',
        label: 'Download Cover Letter (PDF)',
        group: 'Quick Actions',
        hint: 'PDF',
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.coverLetterUrl;
          link.download = PROFILE.coverLetterFileName;
          document.body.appendChild(link);
          link.click();
          link.remove();
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Quick Actions',
        hint: 'Clipboard',
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
          onClose();
        },
      },
      { id: 'nav-home', label: 'Go to Home', group: 'Sections', hint: '#home', run: () => scrollTo('home') },
      { id: 'nav-learning', label: 'Go to Current Learning & AI Lab', group: 'Sections', hint: '#learning', run: () => scrollTo('learning') },
      { id: 'nav-about', label: 'Go to About & Skills', group: 'Sections', hint: '#about', run: () => scrollTo('about') },
      { id: 'nav-projects', label: 'Go to Projects', group: 'Sections', hint: '#projects', run: () => scrollTo('projects') },
      { id: 'nav-experience', label: 'Go to Work Experience', group: 'Sections', hint: '#experience', run: () => scrollTo('experience') },
      { id: 'nav-education', label: 'Go to Education & Schooling', group: 'Sections', hint: '#education', run: () => scrollTo('education') },
      { id: 'nav-cover-letter', label: 'Go to Cover Letter', group: 'Sections', hint: '#cover-letter', run: () => scrollTo('cover-letter') },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Sections', hint: '#contact', run: () => scrollTo('contact') },
      ...PROJECTS.map((proj) => ({
        id: `proj-${proj.id}`,
        label: proj.title,
        group: 'Projects',
        hint: proj.category,
        run: () => scrollTo('projects'),
      })),
    ];
  }, [onClose, setTheme, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  return (
    <div className="palette-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="palette-card" onClick={(e) => e.stopPropagation()}>
        <div className="palette-input-row">
          <Search size={17} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command, section, or theme..."
            aria-label="Command search"
          />
          <button type="button" className="palette-close" onClick={onClose} aria-label="Close palette">
            <X size={16} />
          </button>
        </div>

        <div className="palette-list">
          {filtered.length === 0 ? (
            <div className="palette-empty">No matching commands found.</div>
          ) : (
            filtered.map((item) => (
              <button
                key={item.id}
                type="button"
                className="palette-item"
                onClick={item.run}
              >
                <span className="palette-item-left">
                  {item.id === 'theme-toggle' ? (
                    theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />
                  ) : item.id === 'download-resume' || item.id === 'download-cover-letter' ? (
                    <Download size={15} />
                  ) : item.id === 'copy-email' ? (
                    <Copy size={15} />
                  ) : (
                    <ArrowRight size={15} />
                  )}
                  <span>{item.label}</span>
                </span>
                <span className="palette-item-hint">{item.hint}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
