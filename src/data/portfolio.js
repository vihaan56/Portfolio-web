export const PROFILE = {
  name: 'VIHAAN CHHABRA',
  shortInitials: 'VC',
  headlineSubtitle: 'Software Developer & Founder of Brand Buddies',
  footerTagline: 'Software Developer · Founder of Brand Buddies',
  businessUrl: 'https://brandbuddies.co.in/',
  cyclingRoles: [
    'Software Developer',
    'Founder of Brand Buddies',
    'Full Stack Developer',
    'AI/ML Enthusiast',
    'Problem Solver',
  ],
  githubUsername: 'vihaan56',
  githubUrl: 'https://github.com/vihaan56',
  instagramUrl: 'https://www.instagram.com/_vihaan_chhabra_/',
  linkedinUrl: 'https://www.linkedin.com/in/vihaan-chhabra-1b6670354/',
  publicEmail: null,
  portraitUrl: '/vihaan.jpg',
  resumeUrl: '/resume.pdf',
  education: {
    degree: 'B.Tech Computer Science Engineering (AI & ML)',
    institution: 'NIET, Greater Noida',
    graduationYear: '2028',
    cgpa: '8.5',
  },
  leetcodeSolved: '100+',
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'journey', label: 'Journey', href: '#journey' },
  { id: 'brand-buddies', label: 'Brand Buddies', href: '#brand-buddies' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const ABOUT_COPY = {
  paragraphs: [
    "I'm a Computer Science Engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy building practical software products, exploring emerging technologies and solving problems through code.",
    'My interests include full-stack development, artificial intelligence, machine learning, data structures and algorithms, and building products that solve real-world problems.',
  ],
  interests: [
    'Full-Stack Development',
    'Artificial Intelligence',
    'Machine Learning',
    'Data Structures & Algorithms',
    'Real-World Product Engineering',
  ],
  stats: [
    { value: '2028', label: 'Expected Graduation', detail: 'B.Tech CSE (AI & ML)' },
    { value: '8.5', label: 'CGPA', detail: 'NIET, Greater Noida' },
    { value: '100+', label: 'LeetCode Solved', detail: 'DSA & Problem Solving' },
    { value: '04', label: 'Featured Builds', detail: 'AI, MERN & Web' },
  ],
}

export const PROJECTS = [
  {
    id: 'ai-resume-analyzer',
    number: '01',
    category: 'AI / MACHINE LEARNING',
    title: 'AI RESUME ANALYZER',
    description:
      'An AI-powered resume analysis application using NLP and machine learning.',
    technologies: ['Python', 'NLP', 'Scikit-learn', 'Streamlit'],
    accent: 'violet',
    // Replace null with exact repository URL when ready
    githubUrl: null,
    liveUrl: null,
    highlights: [
      'Natural Language Processing pipeline for parsing and extracting structured resume content.',
      'Machine learning workflow built with Scikit-learn to evaluate relevance and patterns.',
      'Interactive Streamlit interface for uploading resumes and inspecting analysis insights.',
    ],
  },
  {
    id: 'job-portal',
    number: '02',
    category: 'FULL-STACK MERN',
    title: 'JOB PORTAL',
    description:
      'A MERN-based job portal designed to connect job seekers and service providers, with a focus on non-metropolitan cities.',
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    accent: 'blue',
    // Replace null with exact repository URL when ready
    githubUrl: null,
    liveUrl: null,
    highlights: [
      'Full-stack MERN architecture connecting job seekers and local service providers.',
      'Designed specifically to improve opportunity discovery in non-metropolitan cities.',
      'RESTful backend APIs with Express.js & Node.js backed by MongoDB data models.',
    ],
  },
  {
    id: 'richamakeovers',
    number: '03',
    category: 'WEB DEVELOPMENT & SEO',
    title: 'RICHAMAKEOVERS',
    description:
      'A professional portfolio website for a makeup artist business.',
    technologies: ['Web Development', 'Responsive Design', 'SEO'],
    accent: 'indigo',
    // Replace null with exact repository URL if open-sourced
    githubUrl: null,
    liveUrl: 'https://richamakeovers.com',
    highlights: [
      'Production business portfolio crafted to showcase bridal and editorial artistry.',
      'Responsive cross-device layout optimized for mobile and desktop discovery.',
      'Search engine optimization foundations to help local clients find the brand.',
    ],
  },
  {
    id: 'chhabras-kitchen',
    number: '04',
    category: 'CLOUD KITCHEN WEB APP',
    title: "CHHABRA'S KITCHEN",
    description:
      'A cloud kitchen web application with menu management and Firebase integration.',
    technologies: ['React', 'JavaScript', 'Firebase'],
    accent: 'cyan',
    // Replace null with exact repository URL when ready
    githubUrl: null,
    liveUrl: null,
    highlights: [
      'Component-driven React frontend built with modern JavaScript.',
      'Menu management workflow tailored for a cloud kitchen operation.',
      'Cloud-backed data and integration powered by Firebase.',
    ],
  },
]

export const TECH_CATEGORIES = [
  {
    id: 'programming',
    title: 'PROGRAMMING',
    subtitle: 'Core languages & problem solving',
    accent: 'blue',
    items: [
      { name: 'Java', tag: 'OOP & DSA' },
      { name: 'C', tag: 'Systems' },
      { name: 'C++', tag: 'Algorithms' },
      { name: 'Python', tag: 'AI & Scripting' },
      { name: 'JavaScript', tag: 'Web Runtime' },
    ],
  },
  {
    id: 'frontend',
    title: 'FRONTEND',
    subtitle: 'Interfaces & interactive web',
    accent: 'cyan',
    items: [
      { name: 'HTML', tag: 'Semantic Markup' },
      { name: 'CSS', tag: 'Layout & Motion' },
      { name: 'React', tag: 'UI Architecture' },
    ],
  },
  {
    id: 'backend',
    title: 'BACKEND',
    subtitle: 'APIs, servers & data storage',
    accent: 'indigo',
    items: [
      { name: 'Node.js', tag: 'Server Runtime' },
      { name: 'Express.js', tag: 'REST APIs' },
      { name: 'MongoDB', tag: 'NoSQL Database' },
    ],
  },
  {
    id: 'aiml',
    title: 'AI / MACHINE LEARNING',
    subtitle: 'Intelligent models & language',
    accent: 'violet',
    items: [
      { name: 'Python', tag: 'ML Ecosystem' },
      { name: 'Scikit-learn', tag: 'Classical ML' },
      { name: 'TensorFlow', tag: 'Neural Networks' },
      { name: 'NLP', tag: 'Text Intelligence' },
    ],
  },
  {
    id: 'tools',
    title: 'TOOLS',
    subtitle: 'Version control & querying',
    accent: 'slate',
    items: [
      { name: 'Git', tag: 'Source Control' },
      { name: 'GitHub', tag: 'Collaboration' },
      { name: 'SQL', tag: 'Relational Queries' },
    ],
  },
]

export const JOURNEY_ITEMS = [
  {
    id: 'education',
    kind: 'EDUCATION',
    meta: 'Expected Graduation: 2028',
    title: 'B.Tech Computer Science Engineering (AI & ML)',
    organization: 'NIET, Greater Noida',
    detail: 'CGPA: 8.5 · Specializing in Artificial Intelligence and Machine Learning alongside core computer science foundations.',
    active: true,
  },
  {
    id: 'internship',
    kind: 'INTERNSHIP',
    meta: 'AI / ML Track',
    title: 'CodSoft — AI/ML Internship',
    organization: 'CodSoft',
    detail: 'Applied artificial intelligence and machine learning concepts in an internship setting.',
    active: false,
  },
  {
    id: 'mentorship',
    kind: 'MENTORSHIP',
    meta: 'AI / ML Track',
    title: 'Pregrad — AI/ML Mentorship',
    organization: 'Pregrad',
    detail: 'Structured mentorship focused on Artificial Intelligence and Machine Learning.',
    active: false,
  },
]
