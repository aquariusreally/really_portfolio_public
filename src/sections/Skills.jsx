import React from 'react';

const skills = [
  { name: 'Web Frontend (ReactJS, Vite, Javascript)', level: 90 },
  { name: 'TypeScript', level: 80 },
  { name: 'Mobile App Dev (Flutter, Kotlin)', level: 85 },
  { name: 'Cloud Computing', level: 80 },
  { name: 'AI', level: 80 },
  { name: 'Software Engineering and Scrum Planning', level: 80 }
];

export default function Skills({ active }) {
  return (
    
    <div className="section section-skills">
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>Skills</h2>
        <div className="skills-grid ">
          {skills.map((s, i) => (
            <div
              key={s.name}
              className={`skill ${active ? 'in' : ''}`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="skill-top">
                <span className="skill-name">{s.name}</span>
                <span className="skill-level">{s.level}%</span>
              </div>
              <div className="bar">
                <div className="fill" style={{ width: active ? `${s.level}%` : 0 }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}