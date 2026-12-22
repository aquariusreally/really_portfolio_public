import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import Water from './Water'

const projects = [
  ['Dog gesture recognition', 'Computer vision · YOLOv8', 'I trained a classifier to recognise dog postures using more than 1,000 labelled examples with 24 features each.', 'For this personal project, I used supervised learning to distinguish gestures such as sitting and standing.', [
    ['project1_1','Diagram of the keypoints used to track dog posture'],
    ['project1_2','Keypoints detected on a dog lying down'],
    ['project1_3','Dog classified as sitting with 0.88 confidence']
  ]],
  ['Agile web application', 'Django · MongoDB Atlas · Figma', 'In a five-person HKU team, I designed the interface in Figma and built its backend APIs with Python and Django.', 'I documented the APIs, drew UML diagrams and maintained the product backlog. Professor George Mitcheson supervised the project.'],
  ['Slow-motion platformer', 'Unity 2D · C#', 'I built a fast-paced action game where gun recoil changes the player’s momentum and slow motion gives them time to aim.', 'Inspired by Katana Zero, I implemented movement, enemy patrols and hit detection. Dr T. W. Chim supervised the project at HKU.']
]
const experience = [
  ['Jun – Aug 2026','AI Developer Intern','Lemongene Technology Limited','I automated vehicle data collection with GitHub Actions and built a dashboard for fuzzy search and market trends. I also tested a mobile app and integrated purchases for the App Store and Google Play.'],
  ['Jun – Aug 2025','Software AI Engineer Intern','SmartAge Intelligence Limited · CUHK InnoPort','I built Flutter features with Firebase and Google Cloud, designed a vector database and implemented Bluetooth firmware updates for the ESP32-S3. I translated the founder’s requirements into system designs for our ten-person team.'],
  ['May – Jul 2024','Computer Technician','Manpower Services (Hong Kong) Limited','I troubleshot hardware and helped library users work with everyday applications, including Microsoft Office.'],
  ['2022 – 2023','Executive Committee & General Officer','Apple Education VTC iOS Club','I worked with Apple Education staff to organise workshops and mini hackathons where school students learned to code with Swift Playgrounds.']
]
const education = [
  ['2024 – 2027','BEng in Computer Science','The University of Hong Kong','First runner-up among more than 60 teams in the 2025–26 COMP3314 machine learning competition on Kaggle.'],
  ['2022 – 2024','Higher Diploma in Software Engineering','Hong Kong Institute of Vocational Education (Sha Tin)','Graduated with distinction and received two Hong Kong government scholarships for outstanding performance.']
]
const skills = [
  ['Development','JavaScript, TypeScript, React, Python, Java, Kotlin, Swift, Flutter, C#, C++ and C'],
  ['AI engineering','Data preprocessing, feature engineering, machine learning, deep learning and applied LLMs'],
  ['Infrastructure','AWS, Google Cloud, Docker, MongoDB Atlas, Linux, distributed and parallel computing'],
  ['Collaboration','Agile, Scrum, UML and API documentation'],
  ['Languages','English, Cantonese and Mandarin']
]
const linkedin = 'https://www.linkedin.com/in/chantszkin/'
const email = 'aquariusreally@gmail.com'
function Arrow({angle=0}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" style={{transform:'rotate('+angle+'deg)'}} aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
}
function Header(){
  const [open,setOpen] = useState(false)
  return <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <a className="logo" href="#surface" aria-label="Chan Tsz Kin home" onClick={()=>setOpen(false)}>
      <svg viewBox="0 0 52 36" width="47" fill="currentColor" aria-hidden="true"><path d="M0 33 19 2l7 12-4 7-3-6L8 33zm17 0L34 5l18 28H31l4-7h5l-6-9-9 16z"/></svg> 
      {/* Text Here */}Chan Tsz Kin's Portfolio
    </a>
    <button aria-expanded={open} aria-controls="nav" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button>
    <nav id="nav" className={open?'open':''} onClick={()=>setOpen(false)}>
      {['Projects','Experience','Education','Skills','Contact'].map(label=><a key={label} href={'#'+label.toLowerCase()}>{label}{label==='Contact'&&<Arrow angle={225}/>}</a>)}
    </nav>
  </header>
}
const sections = [
  ['surface','Surface'], ['projects','Selected projects'], ['experience','Experience'],
  ['education','Education'], ['skills','Skills'], ['contact','Contact']
]

function SectionMenu({active}) {
  const [open,setOpen] = useState(false)
  const menu = useRef(null)
  const toggle = useRef(null)
  useEffect(()=>{
    if(!open) return
    function dismiss(event) {
      if(!menu.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown',dismiss)
    document.addEventListener('focusin',dismiss)
    return ()=>{
      document.removeEventListener('pointerdown',dismiss)
      document.removeEventListener('focusin',dismiss)
    }
  },[open])
  return <nav className="sections" aria-label="Portfolio sections" ref={menu}
    onKeyDown={event=>{
      if(event.key==='Escape' && open) {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
    <button ref={toggle} aria-expanded={open} aria-controls="section-list" onClick={()=>setOpen(!open)}>
      <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d={open?'M3 3l12 12M3 15L15 3':'M2 4h2m2 0h10M2 9h2m2 0h10M2 14h2m2 0h10'}/>
      </svg>{open?'Close':'Sections'}
    </button>
    <div id="section-list" className={open?'expanded':''}>
      {sections.map(([id,label])=><a key={id} href={'#'+id}
        aria-current={active===id?'location':undefined}
        onClick={()=>setOpen(false)}>{label}</a>)}
    </div>
  </nav>
}

function Ocean(){
  const [current,setCurrent] = useState(null)
  useEffect(()=>{
    const root=document.documentElement
    const meter=document.querySelector('.depth span')
    const targets = sections.map(([id])=>document.getElementById(id))
    function update(){
      const fraction=Math.min(1,Math.max(0,window.scrollY/(root.scrollHeight-innerHeight||1)))
      root.style.setProperty('--dark',fraction)
      meter.textContent=Math.round(4000*fraction)+' m'
      // The header handles navigation at the surface. Recheck real positions
      // after project expansion, image loading, and viewport changes.
      const active = targets.findLast(el=>el.getBoundingClientRect().top<=innerHeight*.35)
      setCurrent(scrollY<innerHeight*.32 ? null : fraction>=.999 ? 'contact' : active?.id)
    }
    update()
    window.addEventListener('scroll',update,{passive:true})
    window.addEventListener('resize',update)
    const observer=new ResizeObserver(update)
    observer.observe(document.body)
    return ()=>{observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
  },[])
  return <><div className="sea" aria-hidden="true"/><div className="depth" aria-hidden="true"><svg width="22" height="20" viewBox="0 0 22 20" fill="none" stroke="currentColor" strokeWidth="1.5">{[5,10,15].map(y=><path key={y} d={'M1 '+y+'q2.5 -3 5 0t5 0 5 0 5 0'}/>)}</svg><span>0 m</span></div>
    {current && <SectionMenu active={current}/>}</>
}
function Log({label,entries}){
  return <section id={label.toLowerCase()}><h2>{label}</h2>
    {entries.map(([date,title,place,description])=><article key={title}><small>{date}</small><div><h3>{title}</h3><strong>{place}</strong><p>{description}</p></div></article>)}
  </section>
}
function App(){
  return <>
    <Ocean/>
    <div id="surface">
      <Header/>
      <div className="intro">
        <small><svg width="17" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>Hong Kong</small>
        <h1>Chan Tsz Kin</h1>
        <div className="role">Software &amp; AI Engineer</div>
        <div className="actions"><a href="#projects">View projects <Arrow/></a><a href={linkedin}>LinkedIn <Arrow angle={225}/></a></div>
      </div>
      <a className="dive" href="#projects"><Arrow/> Scroll to dive</a>
    </div>
    <Water/>
    <main>
      <section id="projects"><h2>Selected projects</h2>
        {projects.map(([title,stack,desc,more,images],i)=><details key={title}>
          <summary><small>0{i+1}</small><div><h3>{title}</h3><strong>{stack}</strong><p>{desc}</p></div><i aria-hidden="true"/></summary>
          <div className="extra">
            <p>{more}</p>
            {images && <div className="project-gallery">
              {images.map(([name,alt])=>{
                const src = './assets/'+name+'.jpg'
                return <a key={name} href={src} target="_blank" rel="noopener" title="Open full-size image">
                  <img loading="lazy" src={src} alt={alt}/>
                </a>
              })}
            </div>}
          </div>
        </details>)}
      </section>
      <Log label="Experience" entries={experience}/>
      <Log label="Education" entries={education}/>
      <section id="skills"><h2>Skills</h2>{skills.map(([group,list])=><article key={group}><strong>{group}</strong><p>{list}</p></article>)}</section>
      <footer id="contact"><h2>Get in touch</h2><a href={'mailto:'+email}>{email} <Arrow angle={225}/></a><a href={linkedin}>LinkedIn <Arrow angle={225}/></a>
      <a href="#surface">Back to surface <Arrow angle={180}/></a></footer>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)


