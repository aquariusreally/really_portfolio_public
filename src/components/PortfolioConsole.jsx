import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { assetUrl } from '../utils/appPaths.js';
import {
  portfolioViews,
  profileHighlights,
  profilePillars,
  educationItems,
  experienceItems,
  projectItems,
  skillItems
} from '../data/portfolioData.js';

function cls(...values) {
  return values.filter(Boolean).join(' ');
}

function useMobilePortfolioView() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const query = window.matchMedia('(max-width: 900px), (max-height: 560px)');
    const update = () => setIsMobile(query.matches);

    update();

    if (query.addEventListener) {
      query.addEventListener('change', update);
      return () => query.removeEventListener('change', update);
    }

    query.addListener(update);
    return () => query.removeListener(update);
  }, []);

  return isMobile;
}


function normalizeProjectImageSrc(src) {
  return assetUrl(src);
}

function getProjectImages(project) {
  const rawImages = Array.isArray(project?.images)
    ? project.images
    : Array.isArray(project?.image)
      ? project.image
      : typeof project?.image === 'string' && project.image.trim()
        ? [project.image]
        : [];

  return rawImages.filter(Boolean).map(normalizeProjectImageSrc);
}

export default function PortfolioConsole({ active, currentView, onSelectView, goToSection, projectLimit = 2, archiveMode = false }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const isMobile = useMobilePortfolioView();

  const activeViewId = archiveMode ? 'projects' : currentView;

  const view = useMemo(
    () => portfolioViews.find((item) => item.id === activeViewId) || portfolioViews[0],
    [activeViewId]
  );

  const displayedProjects = useMemo(() => {
    if (archiveMode) return projectItems;
    if (isMobile) return projectItems.slice(0, 2);
    if (projectLimit == null) return projectItems;
    return projectItems.slice(0, projectLimit);
  }, [archiveMode, isMobile, projectLimit]);

  const stageTitle = archiveMode ? 'Project Archive' : view.title;
  const stageDescription = archiveMode
    ? 'All projects in the archive are listed here in the same project layout.'
    : isMobile && view.id === 'experience'
      ? ''
      : isMobile && view.id === 'projects'
        ? 'Tap More Project for the full archive.'
        : isMobile && view.id === 'information'
          ? 'Compact profile overview for mobile viewing.'
          : view.description;

  const goHome = () => {
    if (goToSection) {
      goToSection('hero', { smooth: true });
      return;
    }

    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderVisual = () => {
    switch (view.id) {
      case 'information':
        return (
          <div className="console-visual console-visual-information clean">
            <div className="console-visual-word">PROFILE</div>
          </div>
        );
      case 'education':
        return (
          <div className="console-visual console-visual-education">
            <div className="console-diploma-stack diploma-a" />
            <div className="console-diploma-stack diploma-b" />
            <div className="console-diploma-stack diploma-c" />
            <div className="console-visual-word">ACADEMICS</div>
          </div>
        );
      case 'experience':
        return (
          <div className="console-visual console-visual-experience">
            <div className="console-bar-cluster">
              <span style={{ height: '38%' }} />
              <span style={{ height: '62%' }} />
              <span style={{ height: '86%' }} />
              <span style={{ height: '58%' }} />
              <span style={{ height: '72%' }} />
            </div>
            <div className="console-visual-word">WORK EXP</div>
          </div>
        );
      case 'projects':
        return (
          <div className="console-visual console-visual-projects">
            <div className="console-window-card card-a" />
            <div className="console-window-card card-b" />
            <div className="console-window-card card-c" />
            <div className="console-visual-word">PROJECTS</div>
          </div>
        );
      case 'skills':
        return (
          <div className="console-visual console-visual-skills">
            <div className="console-radar-ring ring-1" />
            <div className="console-radar-ring ring-2" />
            <div className="console-radar-ring ring-3" />
            <div className="console-radar-core" />
            <div className="console-visual-word">CAPABILITY</div>
          </div>
        );
      default:
        return null;
    }
  };

  const renderContent = () => {
    switch (view.id) {
      case 'information':
        return (
          <div className="console-content-grid info-layout">
            <section className="console-card console-profile-card main inline">
              <div className="console-profile-avatar">C</div>
              <div className="console-profile-copy">
                <strong>CHAN Tsz Kin</strong>
                <small>BEng in Computer Science / Software & AI Engineering</small>
                <a
                  className="console-profile-linkedin"
                  href="https://www.linkedin.com/in/chantszkin/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Chan Tsz Kin LinkedIn profile"
                >
                  <span className="console-linkedin-icon" aria-hidden="true">in</span>
                  <span>linkedin.com/in/chantszkin</span>
                </a>
              </div>
            </section>

            {!isMobile && (
              <section className="console-card console-profile-card sub inline">
                <span>Web & Mobile Apps</span>
                <span>Cloud & Databases</span>
                <span>AI Engineering</span>
              </section>
            )}

            <section className="console-card console-copy-card">
              <span className="console-card-kicker">Overview</span>
              <h3>Computer science student focused on software and AI engineering.</h3>
              {!isMobile && (
                <p>
                  I build web, app, and AI projects with an emphasis on practical implementation, structured engineering work, and product-ready results.
                  My recent work spans Firebase, Google Cloud, backend APIs, computer vision, and agile development.
                </p>
              )}
            </section>

            <section className="console-card console-stats-card">
              <span className="console-card-kicker">Snapshot</span>
              <div className="console-stat-list">
                {profileHighlights.slice(0, isMobile ? 3 : profileHighlights.length).map((item) => (
                  <div key={item.label} className="console-stat-row">
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );
      case 'education':
        return (
          <div className="console-timeline-list">
            {educationItems.map((item, index) => (
              <article key={`${item.title}-${index}`} className="console-card console-timeline-item">
                <div className="console-timeline-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{item.years}</strong>
                </div>
                <div className="console-timeline-body">
                  <h3>{item.title}</h3>
                  <div className="console-muted-line">{item.org}</div>
                  <ul className="console-bullet-list">
                    {item.details.slice(0, isMobile ? 1 : item.details.length).map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        );
      case 'experience':
        return (
          <div className="console-timeline-list">
            {experienceItems.map((job, index) => (
              <article key={`${job.role}-${job.company}`} className="console-card console-timeline-item console-work-timeline-item">
                <div className="console-timeline-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <strong>{job.years}</strong>
                </div>
                <div className="console-timeline-body">
                  <h3>{job.role}</h3>
                  <span className="console-card-kicker">{job.company}</span>
                  <ul className="console-bullet-list">
                    {job.points.slice(0, isMobile ? 2 : job.points.length).map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        );
      case 'projects':
        return (
          <div className="console-stack-list">
            {displayedProjects.map((project, index) => (
              <article key={project.id} className="console-card console-project-card">
                <div className="console-project-top">
                  <div className="console-project-badge">{index + 1}</div>
                  <div className="console-project-heading">
                    <h3>{project.title}</h3>
                    <div className="console-muted-line">{project.meta}</div>
                  </div>
                </div>
                <p>{project.description}</p>
                {!isMobile && getProjectImages(project).length > 0 && (
                  <div
                    className="console-project-gallery"
                    style={{ gridTemplateColumns: `repeat(${Math.min(getProjectImages(project).length, 5)}, var(--console-project-thumb-size))` }}
                  >
                    {getProjectImages(project).map((img, imageIndex) => (
                      <button
                        key={`${project.id}-${imageIndex}`}
                        type="button"
                        className="console-project-image-btn"
                        onClick={() => setPreviewImage({ src: img, alt: `${project.title} ${imageIndex + 1}` })}
                      >
                        <img
                          src={img}
                          alt={`${project.title} ${imageIndex + 1}`}
                          className="console-project-image"
                          loading="lazy"
                          decoding="async"
                        />
                      </button>
                    ))}
                  </div>
                )}
                <div className="console-chip-row">
                  {project.stack.slice(0, isMobile ? 3 : project.stack.length).map((tag) => (
                    <span key={tag} className="console-chip">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="console-project-actions">
                  <button className="console-action-btn primary" onClick={() => setSelectedProject({ ...project, displayCode: String(index + 1) })}>
                    More Info
                  </button>
                </div>
              </article>
            ))}
            {!archiveMode ? (
              <div className="console-project-actions console-project-list-actions">
                <Link className="console-action-btn" to="/?page=archive">
                  More Project
                </Link>
              </div>
            ) : (
              <div className="console-project-actions console-project-list-actions">
                <Link className="console-action-btn" to="/?view=projects#portfolio">
                  Return
                </Link>
              </div>
            )}
          </div>
        );
      case 'skills':
        return (
          <div className="console-content-grid skills-layout">
            <section className="console-card wide">
              <span className="console-card-kicker">Capability levels</span>
              <div className="console-skill-list">
                {skillItems.map((skill) => (
                  <div key={skill.name} className="console-skill-row">
                    <div className="console-skill-top">
                      <span>{skill.name}</span>
                      <strong>{skill.level}%</strong>
                    </div>
                    <div className="console-skill-bar">
                      <span style={{ width: active ? `${skill.level}%` : '0%' }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cls('section portfolio-console', active && 'active', isMobile && 'mobile-compact', archiveMode && 'archive-mode', `view-${view.id}`)}>
      <div className="portfolio-console-grid" aria-hidden="true" />
      <div className="portfolio-console-noise" aria-hidden="true" />
      <div className="portfolio-console-shadow left" aria-hidden="true" />
      <div className="portfolio-console-shadow right" aria-hidden="true" />

      <div className="portfolio-console-shell section-content">
        <header className={cls('portfolio-console-topbar', active && 'in')}>
          {archiveMode ? (
            <>
              <Link to="/?view=projects#portfolio" className="portfolio-console-brand">
                <span className="portfolio-console-brand-mark">C</span>
                <span className="portfolio-console-brand-copy">
                  <strong>CHAN Tsz Kin</strong>
                  <small>project archive</small>
                </span>
              </Link>

              <nav className="portfolio-console-tabs" aria-label="Project archive links">
                <Link to="/?view=projects#hero" className="portfolio-console-tab home">
                  <span>INDEX</span>
                  <small>home</small>
                </Link>
                <Link to="/?view=projects#portfolio" className="portfolio-console-tab active">
                  <span>PROJECT ARCHIVE</span>
                  <small>return</small>
                </Link>
              </nav>
            </>
          ) : (
            <>
              <button type="button" className="portfolio-console-brand" onClick={goHome}>
                <span className="portfolio-console-brand-mark">C</span>
                <span className="portfolio-console-brand-copy">
                  <strong>CHAN Tsz Kin</strong>
                  <small>portfolio system</small>
                </span>
              </button>

              <nav className="portfolio-console-tabs" aria-label="Portfolio contexts">
                <button type="button" className="portfolio-console-tab home" onClick={goHome}>
                  <span>INDEX</span>
                  <small>home</small>
                </button>
                {portfolioViews.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={cls('portfolio-console-tab', item.id === view.id && 'active')}
                    onClick={() => onSelectView?.(item.id)}
                  >
                    <span>{item.label}</span>
                    <small>{item.sublabel}</small>
                  </button>
                ))}
              </nav>
            </>
          )}

          <div className="portfolio-console-icons" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
        </header>

        <div className="portfolio-console-layout">
          <aside className={cls('portfolio-console-menu', active && 'in')}>
            <div className="portfolio-console-menu-label">CONTEXT SWITCH</div>
            <div className="portfolio-console-menu-list">
              {portfolioViews.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={cls('portfolio-console-menu-item', item.id === view.id && 'active')}
                  onClick={() => onSelectView?.(item.id)}
                >
                  <strong>{item.title}</strong>
                  <small>{item.accent}</small>
                </button>
              ))}
            </div>
          </aside>

          <main className={cls('portfolio-console-stage', active && 'in')}>
            <div className="portfolio-console-stage-header">
              <div>
                <span className="portfolio-console-kicker">{view.eyebrow}</span>
                <h2>{stageTitle}</h2>
              </div>
              <div className="portfolio-console-stage-page">{view.short}</div>
            </div>

            {stageDescription ? <p className="portfolio-console-description">{stageDescription}</p> : null}

            <div className="portfolio-console-stage-body" key={view.id}>
              <div className="portfolio-console-visual-wrap">
                {renderVisual()}
                {!archiveMode && view.id === 'projects' && (
                  <div className="portfolio-console-visual-action">
                    <Link className="console-action-btn" to="/?page=archive">
                      More Project
                    </Link>
                  </div>
                )}
                {archiveMode && (
                  <div className="portfolio-console-visual-action portfolio-console-archive-return">
                    <Link className="console-action-btn" to="/?view=projects#portfolio">
                      Return
                    </Link>
                  </div>
                )}
              </div>
              <div
                className={cls('portfolio-console-content-wrap', view.id === 'projects' && 'allow-inner-scroll')}
                data-inner-scroll={view.id === 'projects' ? 'true' : undefined}
              >
                {renderContent()}
              </div>
            </div>
          </main>

          <aside className={cls('portfolio-console-side', active && 'in')}>
            <div className="portfolio-console-emblem">
              <div className="portfolio-console-emblem-ring ring-1" />
              <div className="portfolio-console-emblem-ring ring-2" />
              <div className="portfolio-console-emblem-center">C</div>
            </div>
            <div className="portfolio-console-side-card">
              <div className="portfolio-console-side-number">{view.short}</div>
              <div>
                <strong>{stageTitle}</strong>
              </div>
            </div>
          </aside>
        </div>

        <div className="portfolio-console-watermark" aria-hidden="true">
          {view.giant}
        </div>
      </div>

      {previewImage ? (
        <div className="console-image-preview-backdrop" onClick={() => setPreviewImage(null)}>
          <div className="console-image-preview" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="console-image-preview-close"
              onClick={() => setPreviewImage(null)}
              aria-label="Close image preview"
            >
              ×
            </button>
            <img src={previewImage.src} alt={previewImage.alt} className="console-image-preview-img" decoding="async" />
          </div>
        </div>
      ) : null}

      {selectedProject ? (
        <div className="console-modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="console-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}>
            <div className="console-modal-top">
              <div>
                <span className="console-card-kicker">{selectedProject.displayCode || selectedProject.code}</span>
                <h3>{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                className="console-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                ×
              </button>
            </div>
            <div className="console-muted-line">{selectedProject.meta}</div>
            <p>{selectedProject.details}</p>
            {getProjectImages(selectedProject).length > 0 && (
              <div
                className="console-project-gallery"
                style={{ gridTemplateColumns: `repeat(${Math.min(getProjectImages(selectedProject).length, 5)}, var(--console-project-thumb-size))` }}
              >
                {getProjectImages(selectedProject).map((img, imageIndex) => (
                  <button
                    key={`${selectedProject.id}-${imageIndex}`}
                    type="button"
                    className="console-project-image-btn"
                    onClick={() => setPreviewImage({ src: img, alt: `${selectedProject.title} ${imageIndex + 1}` })}
                  >
                    <img
                      src={img}
                      alt={`${selectedProject.title} ${imageIndex + 1}`}
                      className="console-project-image"
                      loading="lazy"
                      decoding="async"
                    />
                  </button>
                ))}
              </div>
            )}
            <div className="console-chip-row">
              {selectedProject.stack.slice(0, isMobile ? 4 : selectedProject.stack.length).map((tag) => (
                <span key={tag} className="console-chip">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
