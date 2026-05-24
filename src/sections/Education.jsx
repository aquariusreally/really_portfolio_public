import React from 'react';

export default function Education({ active }) {
  const items = [
    {
      title: 'Bachelor of Engineering in Computer Science',
      org: 'The University of Hong Kong (HKU)',
      years: '~2027 (Expected)',
      detailTitle: '',
      details1: 'Current undergraduate degree in computer science',
      details2: 'Focus areas include software engineering, AI, cloud computing, databases, and operating systems',
    }
  ];

  return (
    <div className="section section-education">
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>Education</h2>
        <ul className="timeline">
          {items.map((item, i) => (
            <li key={i} className={`timeline-item ${active ? 'in' : ''}`}>
              <div className="timeline-bullet"></div>
              <div className="timeline-content">
                <div className="timeline-row">
                  <h3>{item.title}</h3>
                  <span className="years">{item.years}</span>
                </div>
                <div className="org">{item.org}</div>
                <p></p>
                <div className="detailTitle">{item.detailTitle}</div>
                <div className="details1">{item.details1}</div>
                <div className="details2">{item.details2}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
