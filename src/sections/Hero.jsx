import React, { useState } from 'react';
import BackgroundVideo from '../components/BackgroundVideo.jsx';
import ParticlesCanvas from '../components/ParticlesCanvas.jsx';

export default function Hero({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="section section-hero">
      <BackgroundVideo src="./assets/hero.mp4" />
      <ParticlesCanvas />

      {/* Top-right navigation */}
      <nav className="hero-nav" aria-label="Primary">
        <button
          className="hamburger"
          aria-expanded={menuOpen ? 'true' : 'false'}
          aria-controls="hero-menu"
          onClick={() => setMenuOpen((v) => !v)}
          title="Menu"
        >
          三
        </button>

        <ul id="hero-menu" className={`menu ${menuOpen ? 'open' : ''}`} role="menu">

          <li role="none">
            <a role="menuitem" href="#hero" onClick={closeMenu}>Home</a>
          </li>
          <li role="none">
            <a role="menuitem" href="#about" onClick={closeMenu}>About Me</a>
          </li>
          <li role="none">
            <a role="menuitem" href="#education" onClick={closeMenu}>Education</a>
          </li>
          <li role="none">
            <a role="menuitem" href="#experience" onClick={closeMenu}>Experience</a>
          </li>
          <li role="none">
            <a role="menuitem" href="#projects" onClick={closeMenu}>Projects</a>
          </li>
          <li role="none">
            <a role="menuitem" href="#skills" onClick={closeMenu}>Skills</a>
          </li>

        </ul>
      </nav>

      {/* Note: fixed a small className typo to enable centering */}
      <div className="section-content .center">
        <h1 className={`title ${active ? 'in' : ''}`}>
          <span className="accent">Hi, I'm</span> Really
        </h1>
        <p className={`subtitle ${active ? 'in' : ''}`}>Software Engineer • React • UI/UX</p>

        <div className={`cta ${active ? 'in' : ''}`}>
          <a href="#about" className="btn primary">About me</a>
          <a href="#skills" className="btn">Skills</a>
        </div>
      </div>

      <div className="scroll-hint">Scroll</div>
    </div>
  );
}