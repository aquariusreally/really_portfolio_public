import React from 'react';

export default function LoadingScreen({ visible = true, label = 'Loading portfolio' }) {
  return (
    <div className={`site-loader ${visible ? 'is-visible' : 'is-hidden'}`} role="status" aria-live="polite" aria-label={label}>
      <div className="site-loader-ring" aria-hidden="true">
        <span />
        <span />
      </div>
      <div className="site-loader-copy">
        <strong>CHAN TSZ KIN</strong>
        <small>Loading portfolio system</small>
      </div>
    </div>
  );
}
