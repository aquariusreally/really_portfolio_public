export const portfolioViews = [
  {
    id: 'information',
    label: 'INFORMATION',
    sublabel: 'profile',
    short: '01',
    eyebrow: 'PERSONAL DOSSIER',
    title: 'Information',
    accent: 'PROFILE',
    description:
      'A quick overview of my background, degree, technical focus, and the areas I am building in now.',
    giant: 'INFO'
  },
  {
    id: 'education',
    label: 'EDUCATION',
    sublabel: 'study',
    short: '02',
    eyebrow: 'ACADEMIC RECORD',
    title: 'Education',
    accent: 'ACADEMICS',
    description:
      'My degree path at HKU and the technical areas that support my software engineering and AI foundation.',
    giant: 'EDU'
  },
  {
    id: 'experience',
    label: 'WORK EXPERIENCE',
    sublabel: 'career',
    short: '03',
    eyebrow: 'FIELD EXPERIENCE',
    title: 'Work Experience',
    accent: 'OPERATOR',
    description:
      'Industry experience in software engineering, AI integration, system design, and product demonstrations.',
    giant: 'WORK'
  },
  {
    id: 'projects',
    label: 'PROJECT EXPERIENCE',
    sublabel: 'build',
    short: '04',
    eyebrow: 'SELECTED BUILDS',
    title: 'Project Experience',
    accent: 'PROJECTS',
    description:
      'Selected academic and applied AI projects covering computer vision, backend APIs, UI design, and agile development.',
    giant: 'BUILD'
  },
  {
    id: 'skills',
    label: 'SKILLS',
    sublabel: 'stack',
    short: '05',
    eyebrow: 'CAPABILITY MAP',
    title: 'Skills',
    accent: 'STACK',
    description:
      'Core programming, cloud, AI, and software engineering capabilities aligned with my CV.',
    giant: 'SKILL'
  }
];

export const profileHighlights = [
  { label: 'Name', value: 'CHAN Tsz Kin' },
  { label: 'Degree', value: 'BEng in Computer Science' },
  { label: 'Expected Graduate', value: '~2027 (Expected)' },
  { label: 'Languages', value: 'English, Cantonese, Mandarin' }
];

export const profilePillars = [
  {
    title: 'What I build',
    body:
      'Web apps, mobile applications, and AI-supported systems that combine clean implementation with practical product thinking.'
  },
  {
    title: 'How I work',
    body:
      'I enjoy turning ideas into structured builds through iterative development, collaboration, and clear technical documentation.'
  },
  {
    title: 'What I value',
    body:
      'Usable interfaces, maintainable systems, applied AI, and software that is ready for demos, testing, and iteration.'
  }
];

export const educationItems = [
  {
    title: 'Bachelor of Engineering in Computer Science',
    org: 'The University of Hong Kong (HKU)',
    years: '~2027 (Expected)',
    details: [
      'Received First Runner-Up Award among 60+ teams in the 2025-26 HKU COMP3314 Machine Learning Kaggle Competition',
      'Technical focus reflected in software engineering, AI engineering, cloud computing, databases, and operating systems.'
    ]
  }
];

export const experienceItems = [
  {
    role: 'Software & AI Engineer',
    company: 'SmartAge Intelligence Limited · Hong Kong',
    years: 'Jun - Aug 2025',
    points: [
      'Engineered a mobile application including UI implementation, Firebase, Google Cloud, AI integration, and token-based encryption with JSON Web Token (JWT).',
      'Designed a vector database and implemented over-the-air updates on ESP32-S3 via Bluetooth.',
      'Executed the software engineering planning phase with UML use case, class, and sequence diagrams while coordinating with a team of 10 members under Agile methodology.',
      'Presented software and AI solutions at Wenweipo, NowTV, Cyberport, and CUHK Innoport Showcase 2025.'
    ]
  },
  {
    role: 'Computer Technician (IT Support)',
    company: 'Manpower Services (Hong Kong) Limited, Hong Kong Library',
    years: 'Jun - Aug 2024',
    points: [
      'Provided IT support for library staff and patrons',
      'Troubleshooting hardware and software issues, setting up workstations, and maintaining network connectivity.'
    ]
  }
];

export const projectItems = [
  {
    id: 'dog-gesture',
    code: 'P-01',
    title: 'AI for Dog Gesture Recognition',
    meta: 'A computer vision project for pet gesture detection using supervised learning and structured labeled data.',
    description:
      '',
    details:
      'Conducted supervised training with more than 1,000 labeled datasets and annotated 24 key points per data point to identify specific canine movements for gesture recognition.',
    stack: ['Computer Vision', 'Supervised Learning', 'Data Labeling', 'Classification', 'OpenCV Library'],
    images: ['./assets/project1_1.jpg','./assets/project1_2.jpg','./assets/project1_3.jpg']
  },
  {
    id: 'webui',
    code: 'P-02',
    title: 'User Interface Design and Frontend Development Project',
    meta: 'Worked on a Front-End Web Development Project, Utilized front-end technologies like ReactJS and Bootstrap.',
    description: 
      '',
    details:
      'Designed UI in Figma, developed by Javascript and Bootstrap Library',
    stack: ['Bootstrap', 'ReactJS', 'Figma', 'Frontend Development'],
    images: ['./assets/project2_1.jpg','./assets/project2_2.jpg','./assets/project2_3.jpg','./assets/project2_4.jpg']
  },
  {
    id: 'agile-web-app',
    code: 'P-03',
    title: 'Agile Web App Engineering Project',
    meta: 'A 5-person group project focused on UI design, backend API development, documentation, and agile collaboration.',
    description:
      '',
    details:
      'Designed UI in Figma, developed backend APIs with Python, Django, and MongoDB Atlas, and contributed to API documentation, product backlog work, and UML diagrams under the supervision of Professor George Mitcheson (HKU).',
    stack: ['Figma', 'Python', 'Django', 'MongoDB Atlas', 'Agile Development'],
    images: []
  }
];

export const skillItems = [
  { name: 'JavaScript, TypeScript, React, Python', level: 90 },
  { name: 'Java, Kotlin, Swift, Flutter, C#, C++', level: 84 },
  { name: 'AWS, Google Cloud, Firebase, MongoDB Atlas', level: 86 },
  { name: 'AI Engineering, Feature Engineering, ML, DL, Applied LLMs', level: 87 },
  { name: 'SDLC, Scrum, Agile, Data Structures, Algorithms, Operating Systems', level: 85 }
];
