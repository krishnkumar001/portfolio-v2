import { ArrowUp } from 'lucide-react';
import { useTheme } from '../context/useTheme';
import { PROFILE } from '../data/portfolioData';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <span className="brand-mark">{PROFILE.initials}</span>
          <span>
            © {CURRENT_YEAR} {PROFILE.name}. Built with React + TypeScript.
          </span>
        </div>

        <div className="footer-right">
          <span className="footer-theme-pill">
            Active theme: <strong>{theme === 'dark' ? 'Dark' : 'White'}</strong>
          </span>
          <a href="#home" className="btn btn-secondary footer-top-btn" aria-label="Back to top">
            <ArrowUp size={15} />
            <span>Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
