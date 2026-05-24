import React from 'react';

export default function NavDots({ labels = [], activeIndex = 0, onSelect }) {
  return (
    <nav className="nav-dots" aria-label="Section navigation">
      <ul>
        {labels.map((label, i) => (
          <li key={label}>
            <button
              className={`dot ${i === activeIndex ? 'active' : ''}`}
              aria-label={`Go to ${label}`}
              aria-current={i === activeIndex ? 'true' : 'false'}
              onClick={() => onSelect(i)}
            >
              <span className="sr-only">{label}</span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}