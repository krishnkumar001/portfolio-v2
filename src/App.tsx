import { useEffect, useState } from 'react';
import './App.css';
import { About } from './components/About';
import { CommandPalette } from './components/CommandPalette';
import { Contact } from './components/Contact';
import { CoverLetter } from './components/CoverLetter';
import { CurrentLearning } from './components/CurrentLearning';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ThemeProvider } from './context/ThemeContext';

function PortfolioShell() {
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      <div className="app-backdrop" aria-hidden="true" />
      <div className="app-orb app-orb--one" aria-hidden="true" />
      <div className="app-orb app-orb--two" aria-hidden="true" />

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero />
        <CurrentLearning />
        <About />
        <Projects />
        <Experience />
        <Education />
        <CoverLetter />
        <Contact />
      </main>

      <Footer />

      {paletteOpen && <CommandPalette onClose={() => setPaletteOpen(false)} />}
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}

export default App;
