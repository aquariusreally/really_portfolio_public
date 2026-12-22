import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import project1Img from '../assets/project1.jpg';

// Reuse the same shape and classes as Projects.jsx
const allProjects = [
  {
    title: 'Dog Gesture Computer Vision AI Project',
    image: '/assets/project1_2.jpg',
    description: 'Supervised Learning, Data labeling, Computer Vision, Recognition',
    meta: 'Deep Learning • OpenCV',
    /*links: [
      { label: 'Live', href: '#' },
      { label: 'GitHub', href: '#' }
    ],*/
    details: {
      title: 'Dog Gesture Computer Vision AI Project',
      description:
        'Worked on an AI and Computer Vision project focused on Recognition. The AI can identify all kinds of quadrupeds and their current gestures (e.g., standing, sitting, etc.) This can help people train their pets and ensure their posture is correct, as well as prevent dogs from sitting in public areas where they might relieve themselves (e.g., hotel lobbies).',
      images: [
        './assets/project1_1.jpg',
        './assets/project1_3.jpg'
      ]
    }
  },
  {
    title: 'User Interface Design and Frontend Development Project',
    image: '/assets/project2_1.jpg',
    description: 'UI Design Project',
    meta: 'React • Bootstrap Framework',
    /*links: [
      { label: 'Live', href: '#' },
      { label: 'GitHub', href: '#' }
    ],*/
    details: {
      title: 'User Interface Design and Frontend Development Project',
      description:
        'The project involved creating a webpage for a food-ordering service (similar to Foodpanda).\
We are proud to have designed the webpage entirely by ourselves.\
Below are some images of our UI, including the main page, food order page, and delivery progress page.\
Note: All project details are fictional and are used solely to practice front-end development. Images were downloaded from free stock photo websites (https://www.pexels.com/).',
      images: [
        './assets/project2_2.jpg',
        './assets/project2_3.jpg',
        './assets/project2_4.jpg'
      ]
    }
  },
  {
    title: 'Project 3',
    image: project1Img,
    description: 'A short description of the project--what it does,',
    meta: 'React • Node • PostgreSQL',
    details: {
      title: 'Project 3 -- Details',
      description:
        'Here is a more comprehensive explanation of Project 3, including your role, decisions, and outcomes.',
      images: ['/assets/project1-detail1.png']
    }
  },
    {
    title: 'Project 4',
    image: project1Img,
    description: 'A short description of the project--what it does,',
    meta: 'React • Node • PostgreSQL',
    details: {
      title: 'Project 3 -- Details',
      description:
        'Here is a more comprehensive explanation of Project 3, including your role, decisions, and outcomes.',
      images: ['/assets/project1-detail1.png']
    }
  },
    {
    title: 'Project 5',
    image: project1Img,
    description: 'A short description of the project--what it does,',
    meta: 'React • Node • PostgreSQL',
    details: {
      title: 'Project 3 -- Details',
      description:
        'Here is a more comprehensive explanation of Project 3, including your role, decisions, and outcomes.',
      images: ['/assets/project1-detail1.png']
    }
  }
];

export default function ProjectDetails() {
  const [openIndex, setOpenIndex] = useState(null);
  const modalRef = useRef(null);
  const backdropRef = useRef(null);

  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 0); // next tick => animate in
    return () => clearTimeout(t);
  }, []);

  const openProject = (i) => setOpenIndex(i);
  const closeModal = () => setOpenIndex(null);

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
    const scroller = document.documentElement;
    const prevOverflow = scroller.style.overflow;
    const prevPaddingRight = scroller.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    scroller.style.overflow = 'hidden';
    if (scrollbarWidth > 0) scroller.style.paddingRight = `${scrollbarWidth}px`;
    scrollLockRef.current = { el: scroller, prevOverflow, prevPaddingRight };
    return () => {
      scroller.style.overflow = prevOverflow;
      scroller.style.paddingRight = prevPaddingRight;
      scrollLockRef.current = { el: null, prevOverflow: '', prevPaddingRight: '' };
    };
  }, [openIndex]);

  // Desktop wheel block on backdrop
  useEffect(() => {
    if (openIndex === null) return;
    const backdropEl = backdropRef.current;
    if (!backdropEl) return;
    const block = (e) => {
      if (e.cancelable) e.preventDefault();
      e.stopPropagation();
    };
    backdropEl.addEventListener('wheel', block, { passive: false });
    return () => backdropEl.removeEventListener('wheel', block);
  }, [openIndex]);

  // Mobile touch handling to prevent background scroll
  useEffect(() => {
    if (openIndex === null) return;
    const modalEl = modalRef.current;
    if (!modalEl) return;
    let startY = 0;
    const onTouchStart = (e) => { startY = e.touches[0].clientY; };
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

  const current = openIndex !== null ? allProjects[openIndex] : null;
  const images = current?.details?.images || [];
  const imgCount = images.length;
  const modalSize = imgCount <= 1 ? 'size-s' : imgCount === 2 ? 'size-m' : 'size-l';
  const cols = Math.min(Math.max(imgCount, 1), 3);

  return (
    <div className="fullpage" style={{ scrollSnapType: 'none', overflowY: 'auto' }}>
      <section className="fp-section" style={{ scrollSnapAlign: 'none' }}>
        <div className="section section-projects">
          <div className="section-content">
            {/* animate title like other sections */}
            <h2 className={`section-title ${active ? 'in' : ''}`}>Projects</h2>

            <div className="projects-grid" style={{ marginTop: 8 }}>
              {allProjects.map((p, i) => (
                <article
                  key={p.title}
                  className={`project ${active ? 'in' : ''}`}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <div className="project-media">
                    <img
                      src={p.image}
                      alt={`${p.title} preview`}
                      loading="lazy"
                      style={{ maxWidth: '300px', width: '100%', height: 'auto' }}
                    />
                  </div>

                  <div className="project-content">
                    <div>
                      <h3 className="project-title">{p.title}</h3>
                      {p.meta && <div className="project-meta">{p.meta}</div>}
                    </div>

                    <p className="project-desc">{p.description}</p>

                    <div className="project-links">
                      <button className="btn primary" onClick={() => openProject(i)}>
                        More Info
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="project-links" style={{ marginTop: 16 }}>
              {/* Go back to home and land on the Projects section */}
              <Link className="btn" to="/#projects">
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>
      </section>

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
                {current?.details?.title || current?.title}
              </h3>
              <button className="modal-close" aria-label="Close dialog" onClick={closeModal}>
                ×
              </button>
            </header>

            <div className="modal-body">
              {current?.details?.description && (
                <div className="modal-text">
                  <p>{current.details.description}</p>
                </div>
              )}

              {imgCount > 0 && (
                <div
                  className={`modal-images ${imgCount === 1 ? 'single' : ''}`}
                  style={{ ['--cols']: cols }}
                >
                  {images.map((src, idx) => (
                    <div className="modal-image-wrap" key={src + idx}>
                      <img
                        src={src}
                        alt={`${current?.title || 'Project'} detail ${idx + 1}`}
                        loading="lazy"
                        style={{ maxWidth: '400px', width: '100%', height: 'auto' }}
                      />
                    </div>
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