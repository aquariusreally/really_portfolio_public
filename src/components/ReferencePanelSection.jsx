import React from 'react';

const SITE_NAV = [
  { href: '#hero', label: 'INDEX', short: '01' },
  { href: '#about', label: 'INFORMATION', short: '02' },
  { href: '#education', label: 'EDUCATION', short: '03' },
  { href: '#experience', label: 'WORK', short: '04' },
  { href: '#projects', label: 'PROJECTS', short: '05' },
  { href: '#skills', label: 'SKILLS', short: '06' }
];

export default function ReferencePanelSection({
  active,
  sectionId,
  pageNumber,
  pageTitle,
  giantLabel,
  accentLabel,
  description,
  menuItems = [],
  metaLabel,
  theme = 'cyan',
  children,
}) {
  return (
    <div className={`section reference-section reference-theme-${theme}`}>
      <div className="reference-grid" aria-hidden="true" />
      <div className="reference-noise" aria-hidden="true" />
      <div className="reference-radial reference-radial-a" aria-hidden="true" />
      <div className="reference-radial reference-radial-b" aria-hidden="true" />

      <div className="reference-shell section-content">
        <header className={`reference-topbar ${active ? 'in' : ''}`}>
          <a href="#hero" className="reference-brand">
            <span className="reference-brand-mark">C</span>
            <span className="reference-brand-copy">
              <strong>CHAN Tsz Kin</strong>
              <small>portfolio system</small>
            </span>
          </a>

          <nav className="reference-site-nav" aria-label="Portfolio sections">
            {SITE_NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={sectionId === item.href.slice(1) ? 'active' : ''}
              >
                <span>{item.label}</span>
                <small>{item.short}</small>
              </a>
            ))}
          </nav>
        </header>

        <div className="reference-layout">
          <aside className={`reference-menu ${active ? 'in' : ''}`}>
            <div className="reference-menu-title">SECTION MAP</div>
            <ul>
              {menuItems.map((item, index) => (
                <li key={`${item.label}-${index}`} className={item.active ? 'active' : ''}>
                  <span className="reference-menu-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.label}</strong>
                    {item.caption ? <small>{item.caption}</small> : null}
                  </div>
                </li>
              ))}
            </ul>
          </aside>

          <main className="reference-main-stage">
            <div className={`reference-heading ${active ? 'in' : ''}`}>
              <div className="reference-page-line">
                <span>{pageNumber} / 06</span>
                <span>{metaLabel || pageTitle}</span>
              </div>
              <div className="reference-heading-row">
                <div>
                  <span className="reference-accent-label">{accentLabel}</span>
                  <h2 className="reference-title">{pageTitle}</h2>
                </div>
                <div className="reference-page-chip">{pageNumber}</div>
              </div>
              <p className="reference-description">{description}</p>
            </div>

            <div className={`reference-panel ${active ? 'in' : ''}`}>{children}</div>
          </main>

          <aside className={`reference-rail ${active ? 'in' : ''}`}>
            <div className="reference-emblem">
              <div className="reference-emblem-ring ring-1" />
              <div className="reference-emblem-ring ring-2" />
              <div className="reference-emblem-ring ring-3" />
              <div className="reference-emblem-core">C</div>
            </div>

            <div className="reference-rail-card">
              <span>{pageNumber}</span>
              <strong>{pageTitle}</strong>
              <small>{metaLabel || 'reference layout'}</small>
            </div>
          </aside>
        </div>
      </div>

      <div className={`reference-watermark ${active ? 'in' : ''}`}>{giantLabel}</div>
    </div>
  );
}
