import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import Water from './Water'
import Pipeline from './Pipeline'

const projects = [
  ['HKU Machine Learning Course, Image Classification', 'HKU ML · Python · Kaggle', 'Our team placed second among 60+ teams in the HKU Kaggle competition. We trained on 50,000 images across ten classes and classified 10,000 test images.', 'Combining 15 models outperformed our best individual classifier, a spatial RBF SVM.', [
    ['comp3314.svg','One training image from each of the ten classes, numbered 0 to 9']
  ], Pipeline],
  ['Dog gesture recognition', 'Computer vision · YOLOv8', 'I trained a classifier to recognise dog postures using more than 1,000 labelled examples with 24 features each.', 'For this personal project, I used supervised learning to distinguish gestures such as sitting and standing.', [
    ['project1_1','Diagram of the keypoints used to track dog posture'],
    ['project1_2','Keypoints detected on a dog lying down'],
    ['project1_3','Dog classified as sitting with 0.88 confidence']
  ]],
  ['Agile web application', 'Django · MongoDB Atlas · Figma', 'In a five-person HKU team, I designed the interface in Figma and built its backend APIs with Python and Django.', 'I documented the APIs, drew UML diagrams and maintained the product backlog. Professor George Mitcheson supervised the project.', [
    ['agile1','Mobile accommodation search and room preference screens in Figma'],
    ['agile2','Desktop accommodation landing page and HKU user dashboard in Figma']
  ]],
  ['Slow-motion platformer', 'Unity 2D · C#', 'I built a fast-paced action game where gun recoil changes the player’s momentum and slow motion gives them time to aim.', 'Inspired by Katana Zero, I implemented movement, enemy patrols and hit detection. Dr T. W. Chim supervised the project at HKU.', [
    ['game1','Player firing at a robot while jumping between platforms'],
    ['game2','Player facing a shielded enemy in a dark brick corridor']
  ]]
]
const experience = [
  ['Jun – Aug 2026','AI Developer Intern','Lemongene Technology Limited','I automated vehicle data collection with GitHub Actions and built a dashboard for fuzzy search and market trends. I also tested a mobile app and integrated purchases for the App Store and Google Play.'],
  ['Jun – Aug 2025','Software AI Engineer Intern','SmartAge Intelligence Limited · CUHK InnoPort','I built Flutter features with Firebase and Google Cloud, designed a vector database and implemented Bluetooth firmware updates for the ESP32-S3. I translated the founder’s requirements into system designs for our ten-person team.'],
  ['May – Jul 2024','Computer Technician','Manpower Services (Hong Kong) Limited','I troubleshot hardware and helped library users work with everyday applications, including Microsoft Office.'],
  ['2022 – 2023','Executive Committee & General Officer','Apple Education VTC iOS Club','I helped Apple Education run Swift Playgrounds workshops and mini hackathons for school students. I received a letter of appreciation from Dr Tony Cheong on behalf of Apple Education for my club leadership and volunteer work at school and university hackathons.']
]
const education = [
  ['2024 – 2027','BEng in Computer Science','The University of Hong Kong',<>Big Data Analytics Focus<br/>First runner-up among more than 60 teams in the 2025–26 COMP3314 machine learning competition on Kaggle.</>],
  ['2022 – 2024','Higher Diploma in Software Engineering','Hong Kong Institute of Vocational Education (Sha Tin)','Graduated with distinction and received two Hong Kong government scholarships for outstanding performance.']
]
const skills = [
  ['Development','JavaScript, TypeScript, React, Python, Java, Kotlin, Swift, Flutter, C#, C++ and C'],
  ['AI engineering','Data preprocessing, feature engineering, machine learning, deep learning and applied LLMs'],
  ['Modern AI Tools','ChatGPT, Claude Code, OpenClaw, Seedance 2.5 and the ChatGPT API. Local LLM implementation and fine-tuning with Qwen and LLaMA-Factory.'],
  ['Version control','Git and GitHub'],
  ['Infrastructure','AWS, Google Cloud, Docker, MongoDB Atlas, Linux, distributed and parallel computing'],
  ['Collaboration','Agile, Scrum, UML and API documentation'],
  ['Languages','English, Cantonese, Mandarin, Japanese']
]
const linkedin = 'https://www.linkedin.com/in/chantszkin/'
const email = 'aquariusreally@gmail.com'
function Arrow({angle=0}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" style={{transform:'rotate('+angle+'deg)'}} aria-hidden="true"><path d="M12 3v17m-7-7 7 7 7-7"/></svg>
}
function Header(){
  const [open,setOpen] = useState(false)
  return <header onKeyDown={e=>{if(e.key==='Escape')setOpen(false)}}>
    <a className="logo" href="#surface" aria-label="Chan Tsz Kin's Portfolio home" onClick={()=>setOpen(false)}>
      <svg viewBox="0 0 52 36" width="47" fill="currentColor" aria-hidden="true"><path d="M0 33 19 2l7 12-4 7-3-6L8 33zm17 0L34 5l18 28H31l4-7h5l-6-9-9 16z"/></svg> 
      Chan Tsz Kin's Portfolio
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
const covers = ['comp3314.svg','project1_2.jpg','agile1.jpg','game1.jpg']

function ProjectGrid(){
  const [active,setActive] = useState(null)
  return <div className="showcases">
    {projects.map((project,index)=><Project key={project[0]} project={project}
      index={index} open={active===index} setActive={setActive}/>)}
  </div>
}

function Project({project,index,open,setActive}){
  const [title,stack,desc,more,images,Diagram] = project
  const trigger=useRef(null)
  const panel=useRef(null)
  const heading='project-'+index
  const panelId=heading+'-details'
  React.useLayoutEffect(()=>{
    if(!open) return
    const top=panel.current.getBoundingClientRect().top
    if(top<0 || top>innerHeight*.55) {
      panel.current.scrollIntoView({block:'start'})
    }
  },[open])
  function collapse(){
    setActive(null)
    trigger.current.focus({preventScroll:true})
    trigger.current.scrollIntoView({block:'nearest'})
  }
  return <>
    <button className="showcase" ref={trigger} aria-expanded={open} aria-controls={panelId}
      onKeyDown={event=>{if(open && event.key==='Escape') collapse()}}
      onClick={()=>open?collapse():setActive(index)}>
      <span className="project-copy">
        <span className="stack">{stack}</span>
        <span className="project-name">{title}</span>
      </span>
      <span className="art"><img src={'./assets/'+covers[index]} loading="lazy" alt=""/></span>
      <span className="plus" aria-hidden="true">{open?'−':'+'}</span>
    </button>
    <div id={panelId} className="project-panel" role="region" aria-labelledby={heading}
      ref={panel} hidden={!open} onKeyDown={event=>{if(event.key==='Escape') collapse()}}>
      {open && <div className="study">
        <button className="close" aria-label="Collapse project" onClick={collapse}>×</button>
        <strong>{stack}</strong>
        <h3 id={heading}>{title}</h3>
        <p>{desc}</p>
        <p>{more}</p>
        <div className="project-gallery">
          {images.map(([name,alt])=>{
            const src = './assets/'+(name.includes('.') ? name : name+'.jpg')
            return <a key={name} href={src} target="_blank" rel="noopener" title="Open full-size image">
              <img loading="lazy" src={src} alt={alt}/>
            </a>
          })}
        </div>
        {Diagram && <Diagram/>}
        <button className="collapse-project" onClick={collapse}>Show less <Arrow angle={180}/></button>
      </div>}
    </div>
  </>
}
const symbols = [
  'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  'M10 2q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10M19 2v6m-3-3h6',
  'M4 5h16v14H4zM8 9l3 3-3 3m6 0h3',
  'M6 3v12q12 0 12-8M6 16a3 3 0 1 0 .01 0M18 2a3 3 0 1 0 .01 0',
  'M7 18h11a5 5 0 0 0 0-10A7 7 0 0 0 5 10a4 4 0 0 0 2 8Z',
  'M9 4a4 4 0 1 0 .01 0M2 21q0-7 7-7t7 7M16 5a3 3 0 0 1 0 6m2 4q4 0 4 6',
  'M12 2a10 10 0 1 0 .01 0M12 2q-9 10 0 20 9-10 0-20M2 12h20'
]
function Skills(){
  return <section id="skills"><h2>Skills</h2>
    <div className="skill-list">{skills.map(([group,list],i)=><article key={group}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={symbols[i]}/></svg>
      <div><h3>{group}</h3><p>{list}</p></div>
    </article>)}</div>
  </section>
}

function App(){
  return <>
    <Ocean/>
    <div id="surface">
      <Header/>
      <div className="intro">
        {/* <small><svg width="17" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 10q0 5-8 12Q4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.7"/></svg>Hong Kong</small> */}
        <h1>Chan Tsz Kin</h1>
        <div className="role">Software &amp; AI Engineer</div>
        <div className="actions"><a href="#projects">Explore projects <Arrow/></a><a href={linkedin}>LinkedIn <Arrow angle={225}/></a></div>
      </div>
      <a className="dive" href="#projects"><Arrow/> Scroll to dive</a>
    </div>
    <Water/>
    <main>
      <section id="projects"><h2>Selected projects</h2>
        <ProjectGrid/>
      </section>
      <Log label="Experience" entries={experience}/>
      <Log label="Education" entries={education}/>
      <Skills/>
      <footer id="contact"><h2>Get in touch</h2><a href={'mailto:'+email}>{email} <Arrow angle={225}/></a><a href={linkedin}>LinkedIn <Arrow angle={225}/></a>
      <a href="#surface">Back to surface <Arrow angle={180}/></a></footer>
    </main>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)











