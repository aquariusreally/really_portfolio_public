import React from 'react';

export default function About({ active }) {
  return (
    <div className="section section-about">
      <div className="bg-shape one"></div>
      <div className="bg-shape two"></div>
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>About Me</h2>
        <p className={`lead ${active ? 'in' : ''}`}>
          I am CHAN Tsz Kin, a BEng in Computer Science student at HKU with interests in software engineering,
          cloud systems, and applied AI.
        </p>

        <div className="two-col">
          <div className={`card ${active ? 'in' : ''}`}>
            <h3>What I do</h3>
            <ul>
              <li>- Software & AI Engineering</li>
              <li>- Web, App, and Database Development</li>
              <li>- Cloud Computing and Firebase-based Systems</li>
              <li>- Computer Vision and Applied Machine Learning</li>
            </ul>
          </div>

          <div className={`card ${active ? 'in' : ''}`}>
            <h3>Highlights</h3>
            <ul>
              <li>- HKU Computer Science undergraduate</li>
              <li>- SmartAge Intelligence Limited, Jun - Aug 2025</li>
              <li>- Agile project experience in 5-person and 10-person teams</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
