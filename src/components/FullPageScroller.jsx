import React, { useCallback, useEffect, useRef, useState } from 'react';
import NavDots from './NavDots.jsx';

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function easeInOutCubic(t) {
  if (t < 0.5) return 4 * t * t * t;
  return 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function getInnerScrollArea(target) {
  return target instanceof Element ? target.closest('[data-inner-scroll="true"]') : null;
}

function canUseInnerScroll(element, deltaY) {
  if (!element) return false;

  const { scrollTop, scrollHeight, clientHeight } = element;
  if (scrollHeight <= clientHeight + 1) return false;

  if (deltaY > 0) return scrollTop + clientHeight < scrollHeight - 1;
  if (deltaY < 0) return scrollTop > 1;
  return false;
}

export default function FullPageScroller({ sections, strict = true, showNavDots = true, portfolioSectionId = 'portfolio', portfolioViewIds = [], currentPortfolioView, onPortfolioViewChange }) {
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [locked, setLocked] = useState(false);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const [heroIntroProgress, setHeroIntroProgress] = useState(0);
  const [sakuraBurst, setSakuraBurst] = useState(null);
  const heroIntroProgressRef = useRef(0);
  const heroAnimationFrameRef = useRef(null);
  const heroSequenceActiveRef = useRef(false);
  const lockTimeoutRef = useRef(null);
  const sakuraTimeoutRef = useRef(null);
  const useStrictScroll = strict;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mediaQuery = window.matchMedia('(max-width: 900px)');
    const updateViewportMode = () => setIsMobileViewport(mediaQuery.matches);

    updateViewportMode();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updateViewportMode);
    } else {
      mediaQuery.addListener(updateViewportMode);
    }

    return () => {
      if (mediaQuery.removeEventListener) {
        mediaQuery.removeEventListener('change', updateViewportMode);
      } else {
        mediaQuery.removeListener(updateViewportMode);
      }
    };
  }, []);

  // Ensure refs array matches sections length
  if (sectionRefs.current.length !== sections.length) {
    sectionRefs.current = sections.map((_, i) => sectionRefs.current[i] || React.createRef());
  }

  const portfolioSectionIndex = sections.findIndex(section => section.id === portfolioSectionId);

  const getPortfolioViewIndex = useCallback(() => {
    if (!portfolioViewIds.length) return -1;
    return portfolioViewIds.indexOf(currentPortfolioView);
  }, [portfolioViewIds, currentPortfolioView]);

  const movePortfolioView = useCallback((direction = 1) => {
    if (portfolioSectionIndex < 0 || activeIndex !== portfolioSectionIndex) return false;
    if (!portfolioViewIds.length || typeof onPortfolioViewChange !== 'function') return false;

    const currentIndex = portfolioViewIds.indexOf(currentPortfolioView);
    if (currentIndex < 0) return false;

    const nextIndex = clamp(currentIndex + direction, 0, portfolioViewIds.length - 1);
    if (nextIndex === currentIndex) return false;

    onPortfolioViewChange(portfolioViewIds[nextIndex]);
    return true;
  }, [portfolioSectionIndex, activeIndex, portfolioViewIds, currentPortfolioView, onPortfolioViewChange]);

  const cancelHeroAnimation = () => {
    if (heroAnimationFrameRef.current) {
      window.cancelAnimationFrame(heroAnimationFrameRef.current);
      heroAnimationFrameRef.current = null;
    }
    heroSequenceActiveRef.current = false;
  };

  const setHeroProgress = value => {
    const nextValue = clamp(value, 0, 1);
    heroIntroProgressRef.current = nextValue;
    setHeroIntroProgress(nextValue);
  };

  const animateHeroTo = (targetValue, options = {}) => {
    const { duration = 1100, onComplete } = options;
    const from = heroIntroProgressRef.current;
    const to = clamp(targetValue, 0, 1);

    cancelHeroAnimation();

    if (Math.abs(to - from) < 0.0001) {
      setHeroProgress(to);
      onComplete?.();
      return;
    }

    const startedAt = performance.now();

    const tick = now => {
      const elapsed = now - startedAt;
      const t = clamp(elapsed / duration, 0, 1);
      const eased = easeInOutCubic(t);
      const nextValue = from + (to - from) * eased;
      setHeroProgress(nextValue);

      if (t < 1) {
        heroAnimationFrameRef.current = window.requestAnimationFrame(tick);
        return;
      }

      heroAnimationFrameRef.current = null;
      onComplete?.();
    };

    heroAnimationFrameRef.current = window.requestAnimationFrame(tick);
  };

  const lockFor = ms => {
    setLocked(true);
    if (lockTimeoutRef.current) {
      window.clearTimeout(lockTimeoutRef.current);
    }
    lockTimeoutRef.current = window.setTimeout(() => setLocked(false), ms);
  };

  const triggerSakuraBurst = useCallback((count = 30) => {
    if (sakuraTimeoutRef.current) {
      window.clearTimeout(sakuraTimeoutRef.current);
    }

    const petals = Array.from({ length: count }, (_, index) => ({
      id: `${Date.now()}-${index}-${Math.random().toString(36).slice(2, 8)}`,
      x: 6 + Math.random() * 88,
      driftX: (Math.random() - 0.5) * 420,
      rise: 42 + Math.random() * 54,
      delay: Math.random() * 140,
      duration: 720 + Math.random() * 420,
      size: 8 + Math.random() * 16,
      rotate: -55 + Math.random() * 110,
      spin: -240 + Math.random() * 480,
      opacity: 0.6 + Math.random() * 0.35
    }));

    setSakuraBurst({
      key: Date.now(),
      petals
    });

    sakuraTimeoutRef.current = window.setTimeout(() => {
      setSakuraBurst(null);
      sakuraTimeoutRef.current = null;
    }, 1350);
  }, []);

  const resolveIndex = useCallback(
    target => {
      if (typeof target === 'number') return clamp(target, 0, sections.length - 1);
      const idx = sections.findIndex(section => section.id === target);
      return idx >= 0 ? idx : 0;
    },
    [sections]
  );

  const scrollToIndex = useCallback((target, opts = { smooth: true }) => {
    const clamped = resolveIndex(target);

    cancelHeroAnimation();

    if (lockTimeoutRef.current) {
      window.clearTimeout(lockTimeoutRef.current);
      lockTimeoutRef.current = null;
    }
    setLocked(false);
    setActiveIndex(clamped);

    if (clamped === 0) {
      setHeroProgress(0);
    }

    const container = containerRef.current;
    const el = sectionRefs.current[clamped]?.current;

    if (container) {
      const sectionHeight = container.clientHeight || window.innerHeight;
      container.scrollTo({
        top: sectionHeight * clamped,
        left: 0,
        behavior: opts.smooth ? 'smooth' : 'auto'
      });
      return;
    }

    if (el) {
      el.scrollIntoView({ behavior: opts.smooth ? 'smooth' : 'auto', block: 'start' });
    }
  }, [resolveIndex, sections.length]);

  const next = useCallback(() => scrollToIndex(activeIndex + 1), [activeIndex, scrollToIndex]);
  const prev = useCallback(() => scrollToIndex(activeIndex - 1), [activeIndex, scrollToIndex]);

  const playHeroIntroAndAdvance = useCallback(() => {
    if (heroSequenceActiveRef.current) return;

    heroSequenceActiveRef.current = true;
    triggerSakuraBurst();
    lockFor(760);

    window.requestAnimationFrame(() => {
      scrollToIndex(1);
      window.setTimeout(() => {
        heroSequenceActiveRef.current = false;
      }, 560);
    });
  }, [scrollToIndex, triggerSakuraBurst]);

  const reverseHeroIntro = useCallback(() => {
    cancelHeroAnimation();
    setHeroProgress(0);
    heroSequenceActiveRef.current = false;
  }, []);

  const goToSection = useCallback((target, opts = {}) => {
    const idx = resolveIndex(target);

    if (opts.trigger === 'hero' && activeIndex === 0 && idx > 0) {
      playHeroIntroAndAdvance();
      return;
    }

    scrollToIndex(idx, opts);
  }, [activeIndex, playHeroIntroAndAdvance, resolveIndex, scrollToIndex]);

  // Observe which section is in view to update activeIndex and hash
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const i = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveIndex(i);
            const id = sections[i]?.id;
            if (id && window.location.hash !== `#${id}`) {
              history.replaceState(null, '', `#${id}`);
            }
          }
        });
      },
      { root: container, threshold: [0.6] }
    );

    sectionRefs.current.forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => observer.disconnect();
  }, [sections.length]);

  // Strict scroll-jacking (wheel/touch/keys)
  useEffect(() => {
    if (!useStrictScroll) return undefined;
    const el = containerRef.current;
    if (!el) return undefined;

    let touchStartY = 0;
    let touchStartX = 0;

    const onWheel = e => {
      if (locked) {
        e.preventDefault();
        return;
      }

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 2) return;

      const innerScrollArea = getInnerScrollArea(e.target);
      if (innerScrollArea && canUseInnerScroll(innerScrollArea, deltaY)) {
        return;
      }

      e.preventDefault();

      if (activeIndex === 0) {
        if (deltaY > 0) {
          playHeroIntroAndAdvance();
          return;
        }

        if (heroIntroProgressRef.current > 0) {
          reverseHeroIntro();
        }
        return;
      }

      if (activeIndex === portfolioSectionIndex) {
        const portfolioViewIndex = getPortfolioViewIndex();
        const lastPortfolioViewIndex = portfolioViewIds.length - 1;

        if (deltaY > 0) {
          if (movePortfolioView(1)) {
            lockFor(700);
            return;
          }

          if (portfolioViewIndex >= lastPortfolioViewIndex) {
            lockFor(450);
            return;
          }
        } else {
          if (movePortfolioView(-1)) {
            lockFor(700);
            return;
          }

          if (portfolioViewIndex <= 0) {
            prev();
            lockFor(900);
            return;
          }
        }
      }

      if (deltaY > 0) next();
      else prev();
      lockFor(900);
    };

    const onKey = e => {
      if (locked) return;
      const code = e.code;

      if (code === 'ArrowDown' || code === 'PageDown' || (code === 'Space' && !e.shiftKey)) {
        e.preventDefault();
        if (activeIndex === 0) {
          playHeroIntroAndAdvance();
          return;
        }
        if (activeIndex === portfolioSectionIndex) {
          const portfolioViewIndex = getPortfolioViewIndex();
          const lastPortfolioViewIndex = portfolioViewIds.length - 1;
          if (movePortfolioView(1)) {
            lockFor(700);
            return;
          }
          if (portfolioViewIndex >= lastPortfolioViewIndex) {
            lockFor(450);
            return;
          }
        }
        next();
        lockFor(900);
      } else if (code === 'ArrowUp' || code === 'PageUp' || (code === 'Space' && e.shiftKey)) {
        e.preventDefault();
        if (activeIndex === 0) {
          reverseHeroIntro();
          return;
        }
        if (activeIndex === portfolioSectionIndex) {
          const portfolioViewIndex = getPortfolioViewIndex();
          if (movePortfolioView(-1)) {
            lockFor(700);
            return;
          }
          if (portfolioViewIndex <= 0) {
            prev();
            lockFor(900);
            return;
          }
        }
        prev();
        lockFor(900);
      } else if (code === 'Home') {
        e.preventDefault();
        scrollToIndex(0, { smooth: true });
      } else if (code === 'End') {
        e.preventDefault();
        cancelHeroAnimation();
        setHeroProgress(1);
        scrollToIndex(sections.length - 1);
      }
    };

    const onTouchStart = e => {
      const t = e.touches[0];
      touchStartY = t.clientY;
      touchStartX = t.clientX;
    };

    const onTouchMove = e => {
      if (locked) return;
      const t = e.touches[0];
      if (!t) return;
      const dy = touchStartY - t.clientY;
      const dx = touchStartX - t.clientX;
      const isMostlyHorizontal = Math.abs(dx) > Math.abs(dy) * 1.2;
      const horizontalScroller = e.target instanceof Element
        ? e.target.closest('.portfolio-console-tabs, .front-hero-menu')
        : null;

      if (isMostlyHorizontal && horizontalScroller) return;
      e.preventDefault();
    };

    const onTouchEnd = e => {
      if (locked) return;
      const t = e.changedTouches[0];
      const dy = touchStartY - t.clientY;
      const dx = touchStartX - t.clientX;

      if (Math.abs(dy) <= Math.abs(dx) || Math.abs(dy) <= 40) return;

      if (activeIndex === 0) {
        if (dy > 0) {
          playHeroIntroAndAdvance();
          return;
        }

        reverseHeroIntro();
        return;
      }

      if (activeIndex === portfolioSectionIndex) {
        const portfolioViewIndex = getPortfolioViewIndex();
        const lastPortfolioViewIndex = portfolioViewIds.length - 1;

        if (dy > 0) {
          if (movePortfolioView(1)) {
            lockFor(700);
            return;
          }
          if (portfolioViewIndex >= lastPortfolioViewIndex) {
            lockFor(450);
            return;
          }
        } else {
          if (movePortfolioView(-1)) {
            lockFor(700);
            return;
          }
          if (portfolioViewIndex <= 0) {
            prev();
            lockFor(700);
            return;
          }
        }
      }

      if (dy > 0) next();
      else prev();
      lockFor(700);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKey);

    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKey);
    };
  }, [useStrictScroll, locked, activeIndex, sections.length, portfolioSectionIndex, portfolioViewIds.length, getPortfolioViewIndex, movePortfolioView]);

  useEffect(() => {
    const onResize = () => {
      const container = containerRef.current;
      if (!container) return;
      container.scrollTo({ top: activeIndex * container.clientHeight, left: 0, behavior: 'auto' });
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [activeIndex]);

  // Jump to hash on first load
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace('#', ''));
    const idx = sections.findIndex(s => s.id === hash);
    if (idx >= 0) {
      window.setTimeout(() => scrollToIndex(idx, { smooth: false }), 0);
    }
  }, []);

  useEffect(() => {
    const onInternalHashLinkClick = event => {
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = decodeURIComponent(href.slice(1));
      const idx = sections.findIndex(section => section.id === targetId);
      if (idx < 0) return;

      event.preventDefault();
      scrollToIndex(idx);
    };

    const onHashChange = () => {
      const hash = decodeURIComponent(window.location.hash.replace('#', ''));
      const idx = sections.findIndex(section => section.id === hash);
      if (idx < 0) return;
      scrollToIndex(idx, { smooth: false });
    };

    document.addEventListener('click', onInternalHashLinkClick, true);
    window.addEventListener('hashchange', onHashChange);

    return () => {
      document.removeEventListener('click', onInternalHashLinkClick, true);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [sections]);

  useEffect(() => {
    return () => {
      cancelHeroAnimation();
      if (lockTimeoutRef.current) {
        window.clearTimeout(lockTimeoutRef.current);
      }
      if (sakuraTimeoutRef.current) {
        window.clearTimeout(sakuraTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="fullpage" ref={containerRef}>
      {sections.map((s, i) => (
        <section
          id={s.id}
          key={s.id}
          data-index={i}
          ref={sectionRefs.current[i]}
          className="fp-section"
          aria-label={s.label}
        >
          {React.cloneElement(s.element, {
            active: isMobileViewport || i === activeIndex,
            index: i,
            total: sections.length,
            scrollProgress: i === 0 ? heroIntroProgress : undefined,
            goToSection
          })}
        </section>
      ))}

      {sakuraBurst ? (
        <div key={sakuraBurst.key} className="sakura-burst" aria-hidden="true">
          {sakuraBurst.petals.map(petal => (
            <span
              key={petal.id}
              className="sakura-petal"
              style={{
                left: `${petal.x}%`,
                width: `${petal.size}px`,
                height: `${petal.size * 0.72}px`,
                animationDelay: `${petal.delay}ms`,
                animationDuration: `${petal.duration}ms`,
                opacity: petal.opacity,
                '--petal-drift': `${petal.driftX}px`,
                '--petal-rise': `${petal.rise}vh`,
                '--petal-rotate': `${petal.rotate}deg`,
                '--petal-spin': `${petal.spin}deg`
              }}
            />
          ))}
        </div>
      ) : null}

      {showNavDots ? (
        <NavDots labels={sections.map(s => s.label)} activeIndex={activeIndex} onSelect={scrollToIndex} />
      ) : null}
    </div>
  );
}
