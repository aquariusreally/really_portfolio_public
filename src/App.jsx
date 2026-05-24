import React, { useMemo, useState } from 'react';
import FullPageScroller from './components/FullPageScroller.jsx';
import Hero from './sections/Hero.jsx';
import PortfolioConsole from './components/PortfolioConsole.jsx';
import { portfolioViews } from './data/portfolioData.js';

export default function App() {
  const validViews = useMemo(() => portfolioViews.map((item) => item.id), []);
  const initialView = new URLSearchParams(window.location.search).get('view');
  const [currentView, setCurrentView] = useState(
    validViews.includes(initialView) ? initialView : 'information'
  );

  React.useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set('view', currentView);
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
  }, [currentView]);

  const portfolioViewIds = useMemo(() => portfolioViews.map((item) => item.id), []);

  const sections = useMemo(
    () => [
      {
        id: 'hero',
        label: 'Home',
        element: <Hero currentView={currentView} onSelectView={setCurrentView} />
      },
      {
        id: 'portfolio',
        label: 'Portfolio',
        element: <PortfolioConsole currentView={currentView} onSelectView={setCurrentView} projectLimit={2} />
      }
    ],
    [currentView]
  );

  return (
    <FullPageScroller
      sections={sections}
      strict={true}
      showNavDots={false}
      portfolioSectionId="portfolio"
      portfolioViewIds={portfolioViewIds}
      currentPortfolioView={currentView}
      onPortfolioViewChange={setCurrentView}
    />
  );
}
