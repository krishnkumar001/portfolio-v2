import { useEffect, useState } from 'react';
import { Command, Download, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { PROFILE } from '../data/portfolioData';
import { CuteRobo } from './CuteRobo';

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'learning', label: 'AI Focus' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'cover-letter', label: 'Cover Letter' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    for (const sec of sections) {
      observer.observe(sec);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-wrapper">
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />
      <nav className="container navbar" aria-label="Primary navigation">
        <a
          href="#home"
          className="brand"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
        >
          <span className="brand-mark">{PROFILE.initials}</span>
          <span className="brand-text">{PROFILE.name}</span>
        </a>

        <div className="nav-links" role="menubar">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${activeId === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenPalette}
            aria-label="Open command palette"
            title="Quick Navigation (Ctrl/Cmd + K)"
          >
            <Command size={14} />
            <span className="cmd-label">Search</span>
            <kbd className="cmd-kbd">⌘K</kbd>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="resume-nav-btn btn-resume-robo"
            title="Download Resume (PDF)"
          >
            <CuteRobo size={19} />
            <span className="resume-nav-text">Resume</span>
            <Download size={13} />
          </a>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'white' : 'dark'} theme`}
            title={`Switch to ${theme === 'dark' ? 'White' : 'Dark'} theme`}
          >
            <span className="theme-toggle-icon">
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </span>
            <span className="theme-toggle-text">{theme === 'dark' ? 'White' : 'Dark'}</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`mobile-nav-link ${activeId === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFileName}
            className="mobile-nav-link mobile-resume-link"
            onClick={() => setMobileOpen(false)}
          >
            <Download size={15} />
            <span>Download Resume (PDF)</span>
          </a>
          <a
            href={PROFILE.coverLetterUrl}
            download={PROFILE.coverLetterFileName}
            className="mobile-nav-link mobile-resume-link"
            onClick={() => setMobileOpen(false)}
          >
            <Download size={15} />
            <span>Download Cover Letter (PDF)</span>
          </a>
        </div>
      )}
    </header>
  );
}
