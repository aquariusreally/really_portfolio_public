import React from 'react';

export default function Experience({ active }) {
  const items = [
    {
      role: 'Software Engineer & AI Engineer',
      company: 'SmartAge Intelligence Limited',
      years: 'June 2025 — August 2025',
      points: [
        'Responsible for Full-stack development of Mobile Application',
        'Work with UI Designer, UI Implementing, Google Firebase, Cloud Function,\n Token Based authentication with JWT',
        'Communicating with 10+ team members under Scrum Planning.',
        'Participated in the Development, Design, and \ndemonstration in Wenweipo, NowTV, Cyberport, CUHK Innoport Showcase 2025'
      ]
    },
    {
      role: 'Computer Technician',
      company: 'Manpower Services (Hong Kong) Limited',
      years: 'June 2024 — August 2024',
      points: [
        'Worked in a small team to troubleshoot computer problems',
        'Responsible for basic IT Support Operations',
        'Replacing computer hardware and peripherals',
        'Guiding library readers to use basic applications'
      ]
    }
  ];

  return (
    <div className="section section-experience">
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>Work Experience</h2>
        <div className="cards">
          {items.map((job, i) => (
            <article key={i} className={`job-card ${active ? 'in' : ''}`}>
              <header className="job-header">
                <div className="job-main">
                  <h3>{job.role}</h3>
                  <span className="company">{job.company}</span>
                </div>
                <span className="years">{job.years}</span>
              </header>
              <ul className="job-points">
                {job.points.map((p, j) => (
                  <li key={j}>
                    {p.split('\n').map((line, k) => (
                      <React.Fragment key={k}>
                        {line}
                        {k < p.split('\n').length - 1 && <br />}
                      </React.Fragment>
                    ))}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}