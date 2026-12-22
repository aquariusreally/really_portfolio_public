import React from 'react';
import FullPageScroller from './components/FullPageScroller.jsx';
import Hero from './sections/Hero.jsx';
import About from './sections/About.jsx';
import Education from './sections/Education.jsx';
import Experience from './sections/Experience.jsx';
import Skills from './sections/Skills.jsx';
import Projects from './sections/Projects.jsx';

export default function App() {
  const sections = [
    { id: 'hero', label: 'Home', element: <Hero /> },
    { id: 'about', label: 'About', element: <About /> },
    { id: 'education', label: 'Education', element: <Education /> },
    { id: 'experience', label: 'Experience', element: <Experience /> },
    { id: 'projects', label: 'Projects', element: <Projects /> },
    { id: 'skills', label: 'Skills', element: <Skills /> }
  ];

  // strict={true} enables "force one section per scroll"
  return <FullPageScroller sections={sections} strict={true} />;
}