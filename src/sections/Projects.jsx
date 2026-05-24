import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { projectItems } from '../data/portfolioData.js';
import { assetUrl } from '../utils/appPaths.js';

function useIsMobile(query = '(max-width: 680px)') {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mql = window.matchMedia(query);

    const onChange = (e) => setIsMobile(e.matches);

    if (mql.addEventListener) {
      mql.addEventListener('change', onChange);
    } else {
      mql.addListener(onChange);
    }

    setIsMobile(mql.matches);

    return () => {
      if (mql.removeEventListener) {
        mql.removeEventListener('change', onChange);
      } else {
        mql.removeListener(onChange);
      }
    };
  }, [query]);

  return isMobile;
}

function normalizeProjectImageSrc(src) {
  return assetUrl(src);
}

function getProjectImages(project) {
  const rawImages = Array.isArray(project?.images)
    ? project.images
    : typeof project?.image === 'string' && project.image.trim()
      ? [project.image]
      : [];

  return rawImages.filter(Boolean).map(normalizeProjectImageSrc);
}

function getProjectSummary(project) {
  return project?.description?.trim() || project?.meta || '';
}

export default function Projects({ active }) {
  const [openIndex, setOpenIndex] = useState(null);
  const modalRef = useRef(null);
  const backdropRef = useRef(null);
  const navigate = useNavigate();

  const openProject = (i) => setOpenIndex(i);
  const closeModal = () => setOpenIndex(null);
  const goToAllProjects = () => {
    navigate('/?page=archive');
  };

  const isMobile = useIsMobile('(max-width: 680px)');

  useEffect(() => {
    if (openIndex === null) return;

    const onKey = (e) => {
      const blocked = ['ArrowDown', 'PageDown', 'Space', 'ArrowUp', 'PageUp', 'Home', 'End'];
      if (blocked.includes(e.code)) {
        e.preventDefault();
        e.stopPropagation();
      }
      if (e.code === 'Escape') closeModal();
    };

    window.addEventListener('keydown', onKey, true);
    const t = setTimeout(() => modalRef.current?.focus(), 0);

    return () => {
      window.removeEventListener('keydown', onKey, true);
      clearTimeout(t);
    };
  }, [openIndex]);

  const scrollLockRef = useRef({ el: null, prevOverflow: '', prevPaddingRight: '' });
  useEffect(() => {
    if (openIndex === null) {
      const { el, prevOverflow, prevPaddingRight } = scrollLockRef.current || {};
      if (el) {
        el.style.overflow = prevOverflow || '';
        el.style.paddingRight = prevPaddingRight || '';
        scrollLockRef.current = { el: null, prevOverflow: '', prevPaddingRight: '' };
      }
      return;
    }

    const scroller = document.querySelector('.fullpage') || document.documentElement;
    const prevOverflow = scroller.style.overflow;
    const prevPaddingRight = scroller.style.paddingRight;

    const scrollbarWidth =
      scroller === document.documentElement
        ? window.innerWidth - document.documentElement.clientWidth
        : scroller.offsetWidth - scroller.clientWidth;

    scroller.style.overflow = 'hidden';
    if (scrollbarWidth > 0) scroller.style.paddingRight = `${scrollbarWidth}px`;

    scrollLockRef.current = { el: scroller, prevOverflow, prevPaddingRight };

    return () => {
      scroller.style.overflow = prevOverflow;
      scroller.style.paddingRight = prevPaddingRight;
      scrollLockRef.current = { el: null, prevOverflow: '', prevPaddingRight: '' };
    };
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const backdropEl = backdropRef.current;
    if (!backdropEl) return;

    const block = (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    };

    backdropEl.addEventListener('wheel', block, { passive: false });
    return () => {
      backdropEl.removeEventListener('wheel', block);
    };
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;

    const modalEl = modalRef.current;
    if (!modalEl) return;

    let startY = 0;

    const onTouchStart = (e) => {
      startY = e.touches[0].clientY;
    };

    const onTouchMove = (e) => {
      const target = e.target;

      if (!modalEl.contains(target)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      const dy = e.touches[0].clientY - startY;
      const atTop = modalEl.scrollTop <= 0;
      const atBottom = Math.ceil(modalEl.scrollTop + modalEl.clientHeight) >= modalEl.scrollHeight;

      if ((dy > 0 && atTop) || (dy < 0 && atBottom)) {
        if (e.cancelable) e.preventDefault();
        return;
      }

      e.stopPropagation();
    };

    document.addEventListener('touchstart', onTouchStart, { capture: true, passive: true });
    document.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });

    return () => {
      document.removeEventListener('touchstart', onTouchStart, { capture: true });
      document.removeEventListener('touchmove', onTouchMove, { capture: true });
    };
  }, [openIndex]);

  const current = openIndex !== null ? projectItems[openIndex] : null;
  const images = getProjectImages(current);
  const imgCount = images.length;
  const modalSize = imgCount <= 1 ? 'size-s' : imgCount === 2 ? 'size-m' : 'size-l';
  const cols = Math.min(Math.max(imgCount, 1), 3);

  return (
    <div className="section section-projects">
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>Projects</h2>

        <div className="projects-scroll">
          <div className="projects-grid">
            {projectItems.map((p, i) => (
              <article
                key={p.id || p.title}
                className={`project ${active ? 'in' : ''}`}
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                {getProjectImages(p)[0] && (
                  <div className="project-media">
                    <img
                      src={getProjectImages(p)[0]}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      style={{ maxWidth: '300px', width: '100%', height: 'auto' }}
                    />
                  </div>
                )}

                <div className="project-content">
                  <div>
                    <h3 className="project-title">{p.title}</h3>
                    {p.meta && <div className="project-meta">{p.meta}</div>}
                  </div>

                  {!isMobile && getProjectSummary(p) && <p className="project-desc">{getProjectSummary(p)}</p>}

                  <div className="project-links">
                    {(p.links?.length || 0) > 0 &&
                      p.links.map((l) => (
                        <a
                          key={l.href + l.label}
                          href={l.href}
                          className="btn"
                          target="_blank"
                          rel="noreferrer noopener"
                        >
                          {l.label}
                        </a>
                      ))}

                    <button className="btn primary" onClick={() => openProject(i)}>
                      More Info
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="project-links" style={{ marginTop: 16 }}>
            <button className="btn" onClick={goToAllProjects}>
              View More Projects...
            </button>
          </div>
        </div>
      </div>

      {openIndex !== null && (
        <div
          ref={backdropRef}
          className="modal-backdrop"
          aria-hidden="false"
          onClick={closeModal}
          style={{ touchAction: 'none' }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className={`modal-window ${modalSize}`}
            ref={modalRef}
            tabIndex={-1}
            style={{ overscrollBehavior: 'contain' }}
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <header className="modal-header">
              <h3 id="project-modal-title" className="modal-title">
                {current?.title}
              </h3>
              <button
                className="modal-close"
                aria-label="Close dialog"
                onClick={closeModal}
              >
                ×
              </button>
            </header>

            <div className="modal-body">
              <p className="project-desc">{current?.details}</p>

              {images.length > 0 && (
                <div
                  className="project-gallery"
                  style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
                >
                  {images.map((src, index) => (
                    <img key={`${src}-${index}`} src={src} alt={`${current?.title} ${index + 1}`} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
