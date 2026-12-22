import React, { useEffect, useRef, useState } from 'react';
import NavDots from './NavDots.jsx';

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

export default function FullPageScroller({ sections, strict = true }) {
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [locked, setLocked] = useState(false);

  // Ensure refs array matches sections length
  if (sectionRefs.current.length !== sections.length) {
    sectionRefs.current = sections.map((_, i) => sectionRefs.current[i] || React.createRef());
  }

  const scrollToIndex = (idx, opts = { smooth: true }) => {
    const clamped = clamp(idx, 0, sections.length - 1);
    const el = sectionRefs.current[clamped]?.current;
    if (el) {
      el.scrollIntoView({ behavior: opts.smooth ? 'smooth' : 'auto', block: 'start' });
    }
  };

  const next = () => scrollToIndex(activeIndex + 1);
  const prev = () => scrollToIndex(activeIndex - 1);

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
    if (!strict) return;
    const el = containerRef.current;
    if (!el) return;

    let touchStartY = 0;
    let touchStartX = 0;

    const lockFor = ms => {
      setLocked(true);
      window.setTimeout(() => setLocked(false), ms);
    };

    const onWheel = e => {
      if (locked) {
        e.preventDefault();
        return;
      }
      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 2) return;
      e.preventDefault();
      if (deltaY > 0) next();
      else prev();
      lockFor(900);
    };

    const onKey = e => {
      if (locked) return;
      const code = e.code;
      if (code === 'ArrowDown' || code === 'PageDown' || (code === 'Space' && !e.shiftKey)) {
        e.preventDefault();
        next();
        lockFor(900);
      } else if (code === 'ArrowUp' || code === 'PageUp' || (code === 'Space' && e.shiftKey)) {
        e.preventDefault();
        prev();
        lockFor(900);
      } else if (code === 'Home') {
        e.preventDefault();
        scrollToIndex(0);
      } else if (code === 'End') {
        e.preventDefault();
        scrollToIndex(sections.length - 1);
      }
    };

    const onTouchStart = e => {
      const t = e.touches[0];
      touchStartY = t.clientY;
      touchStartX = t.clientX;
    };
    const onTouchMove = e => {
      if (!locked) e.preventDefault(); // prevent native scroll
    };
    const onTouchEnd = e => {
      if (locked) return;
      const t = e.changedTouches[0];
      const dy = touchStartY - t.clientY;
      const dx = touchStartX - t.clientX;
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 40) {
        if (dy > 0) next();
        else prev();
        lockFor(700);
      }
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
  }, [strict, locked, activeIndex, sections.length]);

  // Jump to hash on first load
  useEffect(() => {
    const hash = decodeURIComponent(window.location.hash.replace('#', ''));
    const idx = sections.findIndex(s => s.id === hash);
    if (idx >= 0) {
      setTimeout(() => scrollToIndex(idx, { smooth: false }), 0);
    }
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
          {React.cloneElement(s.element, { active: i === activeIndex, index: i, total: sections.length })}
        </section>
      ))}

      <NavDots labels={sections.map(s => s.label)} activeIndex={activeIndex} onSelect={scrollToIndex} />
    </div>
  );
}