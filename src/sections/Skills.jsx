import React from 'react';

const skills = [
  { name: 'JavaScript, TypeScript, React, Python', level: 90 },
  { name: 'Java, Kotlin, Swift, Flutter, C#, C++', level: 84 },
  { name: 'AWS, Google Cloud, Firebase, MongoDB Atlas', level: 86 },
  { name: 'AI Engineering, Feature Engineering, ML, DL, Applied LLMs', level: 87 },
  { name: 'SDLC, Scrum, Agile, Data Structures, Algorithms, Operating Systems', level: 85 }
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
