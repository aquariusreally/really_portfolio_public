import React, { Suspense, lazy, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { getRouterBasename } from './utils/appPaths.js';
import App from './App.jsx';
import LoadingScreen from './components/LoadingScreen.jsx';
import './styles.css';

const ProjectDetails = lazy(() => import('./pages/ProjectDetails.jsx'));

function useBootLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    let timer = null;
    const startedAt = performance.now();
    const minimumVisibleMs = 620;

    const finish = () => {
      const elapsed = performance.now() - startedAt;
      const remaining = Math.max(0, minimumVisibleMs - elapsed);
      timer = window.setTimeout(() => {
        if (!cancelled) setLoading(false);
      }, remaining);
    };

    const afterFirstPaint = () => {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(finish);
      });
    };

    if (document.readyState === 'complete' || document.readyState === 'interactive') {
      afterFirstPaint();
    } else {
      document.addEventListener('DOMContentLoaded', afterFirstPaint, { once: true });
    }

    return () => {
      cancelled = true;
      if (timer) window.clearTimeout(timer);
      document.removeEventListener('DOMContentLoaded', afterFirstPaint);
    };
  }, []);

  return loading;
}

function RootPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  if (params.get('page') === 'archive') {
    return <ProjectDetails />;
  }

  return <App />;
}

function PortfolioRoutes() {
  const loading = useBootLoader();

  return (
    <>
      <Suspense fallback={<LoadingScreen visible={true} label="Loading page" />}>
        <Routes>
          <Route path="/" element={<RootPage />} />
          <Route path="/archive/" element={<ProjectDetails />} />
          <Route path="/project_details/" element={<ProjectDetails />} />
          <Route path="*" element={<App />} />
        </Routes>
      </Suspense>
      <LoadingScreen visible={loading} />
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter basename={getRouterBasename()}>
      <PortfolioRoutes />
    </BrowserRouter>
  </React.StrictMode>
);
