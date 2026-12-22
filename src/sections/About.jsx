import React from 'react';

export default function About({ active }) {
  return (
    <div className="section section-about">
      <div className="bg-shape one"></div>
      <div className="bg-shape two"></div>
      <div className="section-content">
        <h2 className={`section-title ${active ? 'in' : ''}`}>About Me</h2>
        <p className={`lead ${active ? 'in' : ''}`}>
          I'm a passionate developer who loves building rich, interactive experiences on the web.
          I focus on React, accessibility, and performance.
        </p>

        <div className="two-col">
          <div className={`card ${active ? 'in' : ''}`}>
            <h3>What I do</h3>
            <ul>
              <li>- Software Engineer</li>
              <li>- Web Development & Cloud Computing</li>
              <li>- Mobile App Development</li>
              <li>- Game Development</li>
            </ul>
          </div>

          <div className={`card ${active ? 'in' : ''}`}>
            <h3>Highlights</h3>
            <ul>
              <li>Line 1</li>
              <li>Line 2</li>
              <li>Line 3</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}