import React, { useEffect, useMemo, useRef, useState } from 'react';
import { assetUrl } from '../utils/appPaths.js';

const HERO_VIDEO_SRC = assetUrl('assets/hero.mp4');

const KEYBOARD_ROWS = [14, 13, 13, 12, 10];

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export default function MonitorZoomScene({ progress = 0, active = false }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef(null);

  const eased = useMemo(() => {
    const p = clamp(progress, 0, 1);
    return 1 - Math.pow(1 - p, 3);
  }, [progress]);

  const shouldPlayVideo = active;

  const slidePhase = clamp(eased / 0.34, 0, 1);
  const closePhase = clamp((eased - 0.16) / 0.72, 0, 1);
  const fadePhase = clamp((eased - 0.7) / 0.3, 0, 1);

  const physicalFade = 1 - clamp((eased - 0.72) / 0.26, 0, 1);
  const copyFade = 1 - clamp(eased * 1.45, 0, 1);
  const roomFade = 1 - clamp((eased - 0.66) / 0.34, 0, 1);

  const rigScale = 1 + closePhase * 0.08;
  const rigLift = closePhase * 1.8;
  const monitorTransform = `translate(-50%, calc(-50% - ${rigLift}vh)) scale(${rigScale})`;

  const shellRotate = -closePhase * 84;
  const shellDrop = closePhase * 6.5;
  const shellTransform = `translate3d(0, ${shellDrop}%, 0) rotateX(${shellRotate}deg)`;

  const keyboardDrop = slidePhase * 28;
  const keyboardTilt = slidePhase * 10;
  const keyboardOpacity = (1 - clamp(slidePhase * 1.15, 0, 1)) * physicalFade;
  const keyboardTransform = `translate3d(-50%, ${keyboardDrop}vh, 0) perspective(1200px) rotateX(${66 + slidePhase * 5}deg) rotateZ(${keyboardTilt}deg)`;

  const mouseDrop = slidePhase * 29;
  const mouseTilt = slidePhase * 12;
  const mouseOpacity = (1 - clamp(slidePhase * 1.25, 0, 1)) * physicalFade;
  const mouseTransform = `translate3d(-50%, ${mouseDrop}vh, 0) perspective(900px) rotateX(${66 + slidePhase * 6}deg) rotateZ(${-mouseTilt}deg)`;

  const screenRadius = Math.max(12, 26 - closePhase * 16);
  const screenVideoTransform = `scale(${1.03 + closePhase * 0.05})`;
  const screenVideoOpacity = 1 - fadePhase * 0.28;
  const copyTransform = `translate3d(-50%, ${eased * 42}px, 0)`;
  const hudOpacity = 1 - clamp(closePhase * 1.4, 0, 1);
  const standOpacity = (1 - clamp(closePhase * 1.12, 0, 1)) * physicalFade;
  const deskOpacity = 1 - clamp((eased - 0.82) / 0.18, 0, 1) * 0.35;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || videoFailed) return undefined;

    const tryPlay = () => {
      const playPromise = video.play();
      if (playPromise?.catch) {
        playPromise.catch(() => {});
      }
    };

    if (shouldPlayVideo) {
      if (video.readyState >= 2) {
        tryPlay();
        return undefined;
      }

      const handleCanPlay = () => tryPlay();
      video.addEventListener('canplay', handleCanPlay);
      video.addEventListener('loadeddata', handleCanPlay);

      return () => {
        video.removeEventListener('canplay', handleCanPlay);
        video.removeEventListener('loadeddata', handleCanPlay);
      };
    }

    video.pause();
    return undefined;
  }, [shouldPlayVideo, videoFailed]);

  return (
    <div className={`monitor-zoom-scene ${active ? 'active' : ''}`}>
      <div className="scene-room-glow scene-room-glow-a" style={{ opacity: 0.65 * roomFade }} />
      <div className="scene-room-glow scene-room-glow-b" style={{ opacity: 0.65 * roomFade }} />
      <div className="scene-room-grid" style={{ opacity: 0.22 * roomFade }} />

      <div className="monitor-stage">
        <div className="monitor-rig" style={{ transform: monitorTransform }}>
          <div className="monitor-shadow" style={{ opacity: 0.42 * physicalFade }} />

          <div
            className="monitor-shell"
            style={{
              opacity: physicalFade,
              transform: shellTransform,
            }}
          >
            <div className="monitor-camera" />
            <div className="monitor-speaker speaker-left" />
            <div className="monitor-speaker speaker-right" />

            <div className="monitor-screen" style={{ borderRadius: `${screenRadius}px` }}>
              {!videoFailed && (
                <video
                  ref={videoRef}
                  className="monitor-video"
                  src={HERO_VIDEO_SRC}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  style={{
                    transform: screenVideoTransform,
                    opacity: screenVideoOpacity,
                  }}
                  onLoadedData={(event) => {
                    if (active) {
                      const playPromise = event.currentTarget.play();
                      if (playPromise?.catch) {
                        playPromise.catch(() => {});
                      }
                    }
                  }}
                  onCanPlay={(event) => {
                    if (active) {
                      const playPromise = event.currentTarget.play();
                      if (playPromise?.catch) {
                        playPromise.catch(() => {});
                      }
                    }
                  }}
                  onError={() => setVideoFailed(true)}
                />
              )}

              {videoFailed && (
                <div className="monitor-video-fallback">
                  <div className="fallback-badge"></div>
                  <div className="fallback-title">Video preview</div>
                  <p>The monitor is ready. Place your video at public/assets/hero.mp4 and it will play on the home screen.</p>
                </div>
              )}

              <div className="screen-vignette" />
              <div className="screen-glass" />

              <div className="screen-hud" style={{ opacity: hudOpacity }}>
                <div className="screen-hud-chip"></div>
                <div className="screen-hud-line" />
                <div className="screen-hud-status">Scroll to enter</div>
              </div>
            </div>
          </div>

          <div className="monitor-stand" style={{ opacity: standOpacity }} />
          <div className="monitor-base" style={{ opacity: standOpacity }} />
        </div>

        <div className="desk-surface" style={{ opacity: deskOpacity }} />

        <div
          className="desk-keyboard"
          style={{
            opacity: keyboardOpacity,
            transform: keyboardTransform,
          }}
          aria-hidden="true"
        >
          {KEYBOARD_ROWS.map((count, rowIndex) => (
            <div className="keyboard-row" key={rowIndex}>
              {Array.from({ length: count }).map((_, keyIndex) => (
                <span
                  key={`${rowIndex}-${keyIndex}`}
                  className={`keyboard-key ${keyIndex % 6 === 0 ? 'wide' : ''}`}
                />
              ))}
            </div>
          ))}
        </div>

        <div
          className="desk-mouse"
          style={{
            opacity: mouseOpacity,
            transform: mouseTransform,
          }}
          aria-hidden="true"
        >
          <span className="desk-mouse-line" />
        </div>

        <div
          className="hero-copy-block"
          style={{
            opacity: copyFade,
            transform: copyTransform,
          }}
        >
          <div className="hero-kicker">Portfolio interface</div>
          <h1 className={`title ${active ? 'in' : ''}`}>
            <span className="accent">Hi, I&apos;m</span> CHAN Tsz Kin
          </h1>
          <p className={`subtitle ${active ? 'in' : ''}`}>
            Scroll once to slide the desk gear down, flip the screen forward, and continue into the site.
          </p>

          <div className={`cta ${active ? 'in' : ''}`}>
            <a href="#about" className="btn primary">About me</a>
            <a href="#projects" className="btn">Projects</a>
          </div>

          <div className="enter-monitor-hint">Scroll to start the intro</div>
        </div>
      </div>
    </div>
  );
}
