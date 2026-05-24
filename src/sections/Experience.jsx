import React from 'react';

export default function Experience({ active }) {
  const items = [
    {
      role: 'Software & AI Engineer',
      company: 'SmartAge Intelligence Limited · Hong Kong',
      years: 'Jun - Aug 2025',
      points: [
        'Engineered a mobile application including UI implementation, Firebase, Google Cloud, AI integration, and token-based encryption with JWT.',
        'Designed a vector database and implemented over-the-air updates on ESP32-S3 via Bluetooth.',
        'Executed UML use case, class, and sequence diagrams and coordinated with a team of 10 members under Agile methodology.',
        'Presented software and AI solutions at Wenweipo, NowTV, Cyberport, and CUHK Innoport Showcase 2025.'
      ]
    }
  ];

  return (
    <div className="section section-experience">
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>Experience</h2>
        <div className="timeline work-timeline-list">
          {items.map((item, i) => (
            <article key={i} className={`timeline-item work-timeline-item ${active ? 'in' : ''}`}>
              <div className="work-timeline-meta">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <strong>{item.years}</strong>
              </div>
              <div className="timeline-content work-timeline-content">
                <h3>{item.role}</h3>
                <div className="org">{item.company}</div>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
