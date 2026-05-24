import React from 'react';
import PortfolioConsole from '../components/PortfolioConsole.jsx';

export default function ProjectDetails() {
  return (
    <div className="fullpage" style={{ scrollSnapType: 'none', overflowY: 'auto' }}>
      <section className="fp-section" style={{ minHeight: '100dvh', height: 'auto', scrollSnapAlign: 'none' }}>
        <PortfolioConsole active={true} currentView="projects" archiveMode={true} />
      </section>
    </div>
  );
}
