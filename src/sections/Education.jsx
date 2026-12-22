import React from 'react';

export default function Education({ active }) {
  const items = [
    {
      title: 'Bachelor in Computer Science',
      org: 'University of Hong Kong (HKU)',
      years: 'Class of 2026',
      detailTitle: '',
      details1: 'Data Science, Machine Learning, Applied Deep Learning',
      details2: 'Web Development, Mobile App Development, Database and Cloud Computing',
    },
    {
      title: 'High School Studies and HKEAA Applied Learning in Game Design',
      org: 'Hong Kong Institute of Information Technology',
      years: '',
      details1: 'Attained with Distinction (I)',
      details2: 'Basic Principle in Game Development'
    },{
      title: 'Online Courses',
      org: 'NVIDIA Deep Learning Institute (DLI)',
      years: 'Ongoing',
      details1: ''
    },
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
                
                {/*<p>{item.details}</p>
                <p>{item.details2}</p>*/}
              
              
              </div>

            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}