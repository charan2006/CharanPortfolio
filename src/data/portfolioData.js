// ── Content for the portfolio ──
// Sourced from Charanjeet's resume. Edit anything here; components read from this file.

export const profile = {
  name: 'Charanjeet Sattarapu',
  role: 'Full-Stack Developer',
  headline: ['Full-Stack Developer', 'AI Integrations', 'MERN Stack', 'Product-minded Builder'],
  tagline:
    'I ship deployed products end to end — event platforms, generative-AI prep tools and real-time computer-vision APIs.',
  summary:
    'Full-stack developer who ships deployed products end to end: an event platform, a generative-AI placement prep app, and a real-time facial and speech analysis API. Algoleap intern on Sivett, where regression testing and UI design kept hiring workflows reliable.',
  location: 'Secunderabad, India',
  availability: 'Open to full-stack & AI roles',
  email: 'charan.sattarapu@gmail.com',
  phone: '+91 8008075869',
  portfolioUrl: 'https://charan-portfolio-steel.vercel.app/',
  resumeUrl:
    'https://drive.google.com/file/d/1-YVDzKVlcs1Lzh4CDYwCZgislWG7mj59/view?usp=sharing',
  socials: [
    { label: 'GitHub', href: 'https://github.com/charan2006' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/charan-sattarapu-b57965338/' },
    { label: 'Live site', href: 'https://charan-portfolio-steel.vercel.app/' },
  ],
}

export const about = {
  paragraphs: [
    'I specialise in building responsive interfaces with React.js and secure, high-performance backends with Node.js, Express.js, MongoDB and Supabase — wiring in REST APIs, authentication and third-party services to make applications genuinely data-driven.',
    'Lately I spend most of my time on the AI side of that work: generative-AI question engines, in-browser code execution, and MediaPipe pipelines for facial and speech analysis. Clean, maintainable code and interfaces that feel effortless are the non-negotiables.',
  ],
  stats: [
    { value: 9.25, decimals: 2, suffix: '', label: 'CGPA · B.Tech CSE' },
    { value: 3, decimals: 0, suffix: '', label: 'Products deployed live' },
    { value: 4, decimals: 0, suffix: '+', label: 'Full-stack projects built' },
    { value: 2, decimals: 0, suffix: '', label: 'Hackathons competed' },
  ],
}

export const skillGroups = [
  {
    label: 'Languages',
    skills: ['C++', 'Java', 'Python', 'JavaScript', 'SQL'],
  },
  {
    label: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express.js', 'Tailwind CSS'],
  },
  {
    label: 'Databases',
    skills: ['MySQL', 'MongoDB', 'Supabase'],
  },
  {
    label: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'Postman', 'Vite', 'Vercel'],
  },
  {
    label: 'AI & Testing',
    skills: [
      'Generative AI',
      'Computer Vision',
      'MediaPipe',
      'REST APIs',
      'JWT',
      'API Testing',
      'Regression Testing',
    ],
  },
  {
    label: 'Spoken',
    skills: ['English', 'Hindi', 'Telugu'],
  },
]

export const projects = [
  {
    title: 'A-Event-O',
    tagline: 'Event lifecycle platform',
    description:
      'Unified the entire event lifecycle — planning, approvals, registration, attendance, feedback and certificates — in one platform. Students discover events, register solo or in teams, join waitlists and download certificates, while admins, faculty coordinators and student organisers get dedicated dashboards for creation, registrations, attendance, communications, budgets and certificates.',
    tags: [
      'Full-Stack Web',
      'Role-Based Dashboards',
      'Notifications',
      'Waitlists',
      'Certificates',
    ],
    link: 'http://163.223.191.52/',
    linkLabel: 'Live demo',
  },
  {
    title: 'PlacePrep',
    tagline: 'Generative-AI placement prep',
    description:
      'Replaced a stack of separate prep tools with one workflow that unifies planning, practice and coding. Builds a personalised plan from each student’s target role, timeline and skill level, generates aptitude, technical and coding questions at adjustable difficulty with generative AI, and includes an in-browser coding interface to write, run and test solutions against test cases.',
    tags: ['Full-Stack Web', 'Generative AI', 'In-Browser Code Execution'],
    link: 'https://placeprep-frontend-lac.vercel.app/',
    linkLabel: 'Live demo',
  },
  {
    title: 'AMPUS',
    tagline: 'Real-time facial + speech analysis',
    description:
      'A real-time emotion and behaviour detection API that pairs MediaPipe facial-landmark heatmaps with vocal features for stronger recognition, and speeds up inference across the multimodal facial + speech pipeline.',
    tags: ['Python', 'MediaPipe', 'Computer Vision', 'REST APIs'],
    link: 'https://github.com/charan2006/AMPUS',
    linkLabel: 'View code',
  },
  {
    title: 'Smart Todo',
    tagline: 'Natural-language task manager',
    description:
      'A full-stack MERN task manager with Grok AI wired in, so tasks can be created, organised and updated in natural language. Secure JWT auth, real-time CRUD and a responsive interface built for daily use.',
    tags: ['React', 'Node.js', 'MongoDB', 'Grok API', 'JWT'],
    link: 'https://todo-frontend-coral-chi.vercel.app/todos',
    linkLabel: 'Live demo',
  },
]

export const workExperience = [
  {
    role: 'AI & Web Development Intern',
    company: 'Algoleap',
    location: 'On-site · Hyderabad',
    period: 'Jun 2026 — Sep 2026',
    summary:
      'Worked on Sivett, a candidate hiring platform covering resume scoring, interviews and the workflows around them.',
    achievements: [
      'Protected resume scoring and interview workflows from regressions with a new automated test suite.',
      'Made interview sessions safer to ship by validating the candidate-facing session API with Postman.',
      'Shaped how users move through resume scoring and interviews by designing Sivett’s UI.',
    ],
    tools: ['Postman', 'API Testing', 'Regression Testing', 'UI Design', 'Sivett'],
  },
]

export const education = [
  {
    role: 'B.Tech, Computer Science & Engineering',
    company: 'Sreenidhi University, Hyderabad',
    period: '2024 — 2028',
    metric: 'CGPA 9.25',
    description:
      'Building and shipping full-stack products alongside coursework, with a focus on AI and API integration.',
  },
  {
    role: 'Techathon 2.0 · RAMpage V2.6',
    company: 'Hackathon participant',
    period: 'Hackathons',
    metric: '2 builds',
    description:
      'Rapid prototyping and pitching under time pressure — problem framing, build, demo.',
  },
  {
    role: 'Intermediate (MPC)',
    company: 'Narayana Junior College, Hyderabad',
    period: '2024',
    metric: '96.4%',
    description: 'Pre-university studies in Maths, Physics and Chemistry.',
  },
  {
    role: 'Secondary Schooling',
    company: 'Sri Chaitanya School, Hyderabad',
    period: '2022',
    metric: '89%',
    description: '',
  },
]

// Kept for the older Experience component if it is ever used again.
export const experience = education

export const certifications = ['DSA & Web Development — Apna College']
