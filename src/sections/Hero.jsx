import React, { useEffect, useRef, useState } from 'react';
import { portfolioViews } from '../data/portfolioData.js';
import { assetUrl } from '../utils/appPaths.js';

const heroVideo = assetUrl('assets/hero.mp4');
const heroPoster = '';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export default function Hero({ active, scrollProgress = 0, onSelectView, currentView, goToSection }) {
  const videoRef = useRef(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const progress = clamp(scrollProgress, 0, 1);
  const fade = 1 - progress * 0.92;
  const videoScale = 1 + progress * 0.12;
  const videoShift = progress * 18;
  const leftPaneShift = progress * -9;
  const topbarShift = progress * -28;
  const footerShift = progress * 40;

  const openPortfolio = (viewId = currentView || 'information') => {
    onSelectView?.(viewId);

    if (goToSection) {
      goToSection('portfolio', { smooth: true, trigger: 'hero' });
      return;
    }

    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let timeoutId = null;
    let idleId = null;
    const loadVideo = () => setShouldLoadVideo(true);

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(loadVideo, { timeout: 900 });
    } else {
      timeoutId = window.setTimeout(loadVideo, 220);
    }

    return () => {
      if (idleId !== null && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo) return;

    if (active) {
      const playPromise = video.play();
      if (playPromise?.catch) playPromise.catch(() => {});
      return;
    }

    video.pause();
  }, [active, shouldLoadVideo]);

  return (
    <div className="section section-hero front-hero">
      {heroPoster ? (
        <img
          className="front-hero-poster"
          src={heroPoster}
          alt=""
          aria-hidden="true"
          decoding="async"
          fetchPriority="high"
        />
      ) : null}

      {shouldLoadVideo ? (
        <video
          ref={videoRef}
          className={`front-hero-video ${videoReady ? 'is-loaded' : 'is-loading'}`}
          src={heroVideo}
          poster={heroPoster || undefined}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          style={{
            transform: `scale(${videoScale}) translate3d(0, ${videoShift}px, 0)`
          }}
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={(event) => {
            setVideoReady(true);
            if (!active) return;
            const playPromise = event.currentTarget.play();
            if (playPromise?.catch) playPromise.catch(() => {});
          }}
        />
      ) : null}

      <div className="front-hero-backdrop" aria-hidden="true" />
      <div className="front-hero-noise" aria-hidden="true" />
      <div className="front-hero-glow front-hero-glow-left" aria-hidden="true" />
      <div className="front-hero-glow front-hero-glow-right" aria-hidden="true" />

      <header
        className="front-hero-topbar"
        style={{
          opacity: fade,
          transform: `translate3d(0, ${topbarShift}px, 0)`
        }}
      >
        <button type="button" className="front-hero-brand">
          <span className="front-hero-brand-mark">C</span>
          <span className="front-hero-brand-text">
            <strong>CHAN TSZ KIN</strong>
            <small>portfolio system</small>
          </span>
        </button>

        <nav className="front-hero-menu" aria-label="Primary">
          <button type="button" className="front-hero-menu-item active">
            <span>INDEX</span>
            <small>home</small>
          </button>
          {portfolioViews.map((item) => (
            <button
              key={item.id}
              type="button"
              className="front-hero-menu-item"
              onClick={() => openPortfolio(item.id)}
            >
              <span>{item.label}</span>
              <small>{item.sublabel}</small>
            </button>
          ))}
        </nav>
      </header>

      <div
        className="front-hero-left-panel"
        style={{
          opacity: fade,
          transform: `translate3d(${leftPaneShift}%, 0, 0)`
        }}
      >
        <div className="front-hero-left-inner">
          <div className="front-hero-index-label">01 / FRONTPAGE</div>
          <div className="front-hero-giant">CHAN</div>
          <div className="front-hero-giant">Portfolio</div>
          <div className="front-hero-copy">
            <p className="front-hero-kicker">Interactive landing screen</p>
            <h1>Welcome to my portfolio</h1>
            <p>
              This portfolio is aligned with my CV and highlights my education, software and AI work
              experience, selected project experience, and technical skills in one interface.
            </p>
          </div>
        </div>
      </div>

      <footer
        className="front-hero-footer"
        style={{
          opacity: fade,
          transform: `translate3d(0, ${footerShift}px, 0)`
        }}
      >
        <div className="front-hero-footer-copy">
          <div className="front-hero-footer-title">CHAN TSZ KIN</div>
          <div className="front-hero-footer-meta">
            <span>BEng in Computer Science · Software & AI Engineering</span>
            <button type="button" className="front-hero-inline-link" onClick={() => openPortfolio('projects')}>
              See selected work
            </button>
          </div>
        </div>

        <button type="button" className="front-hero-scroll-cue" onClick={() => openPortfolio('information')}>
          <span>ENTER</span>
          <strong>↓</strong>
        </button>
      </footer>
    </div>
  );
}
