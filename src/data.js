export const EMAIL = 'anspriya2023@gmail.com';
import smartpreview from './assets/smart.png';
import youtubepreview from './assets/yt.jpg';
import ecommercepreview from './assets/comm.jpg';
import waitlistpreview from './assets/res.jpg';
import carpreview from './assets/car.webp';
import yrcpreview from './assets/yrc.jpg';
export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const LEARNING_TOPICS = [
  {
    id: 'llm-foundations',
    title: 'LLM Foundations',
    status: 'Covered',
    statusVariant: 'covered',
    description: 'Learned core LLM concepts, prompt design, and token fundamentals.',
    stageLabel: 'Fundamentals',
    stageStep: 3,
    tags: ['llm', 'prompts', 'tokens'],
    footerNote: 'Core Concepts · Completed',
  },
  {
    id: 'rag-evaluation',
    title: 'RAG & Evaluation',
    status: 'Covered',
    statusVariant: 'covered',
    description: 'Explored RAG architecture, embeddings, and evaluation approaches.',
    stageLabel: 'Theory',
    stageStep: 3,
    tags: ['rag', 'embeddings', 'evals'],
    footerNote: 'Architecture & Evals · Completed',
  },
  {
    id: 'n8n-workflows',
    title: 'n8n Automation',
    status: 'Built a Project',
    statusVariant: 'built',
    description: 'Built a news digest workflow using triggers and API integrations.',
    stageLabel: 'Hands-on',
    stageStep: 3,
    tags: ['n8n', 'webhooks', 'apis'],
    footerNote: 'Project: News Digest Workflow',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI',
    status: 'Exploring',
    statusVariant: 'exploring',
    description: 'Exploring agent fundamentals, tool calling, and workflow patterns.',
    stageLabel: 'Concepts',
    stageStep: 1,
    tags: ['agents', 'tool-calling', 'workflows'],
    footerNote: 'Active Focus · Tool Calling',
  },
];

export const STATS = [
  {
    label: 'Academic Standing',
    value: '8.86 CGPA',
    caption: 'B.E. CSE · Velammal Engineering College',
  },
  {
    label: 'Shipped Systems',
    value: '6+ Projects',
    caption: 'Full-Stack Web, AI & Real-Time Systems',
  },
  {
    label: 'Credentials',
    value: '7+ Certifications',
    caption: 'Cloud, GenAI, SQL & Database Systems',
  },
];

export const ACHIEVEMENTS = [
  {
    title: '1st Prize — Velammal Internal Hackathon',
    body: 'Presented an innovative solution for streamlining NBA accreditation audits through a centralized digital platform.',
    outcome: 'Secured 1st prize for proposing a solution based on an SIH problem statement focused on institutional audit data collection and management.',
  },
  {
    title: 'Technical Project Manager — Youth Red Cross',
    body: 'Led technical initiatives and collaborated with junior team members to develop and maintain the YRC digital presence.',
    outcome: 'Led the YRC main website project, contributed to LifeConnect (blood donor platform), and participated in social awareness initiatives and events.',
  },
  {
    title: 'BLOCKATHON & Cloud/AI Certifications',
    body: 'Developed a CGPA Calculator App at BLOCKATHON and earned certifications across AWS, IBM, and MongoDB.',
    outcome: 'Applied problem-solving and development skills while strengthening knowledge in cloud computing, AI, and databases.',
  },
];

export const PROJECT_FILTERS = [
  { key: 'all', label: 'All (6)' },
  { key: 'ai', label: 'AI / LLM' },
  { key: 'fullstack', label: 'Full-Stack' },
  { key: 'systems', label: 'Systems' },
];


export const SKILLS = [
  { name: 'Python', icon: 'Py', count: 5, filter: 'Python', tone: 'text-amber-400' },
  { name: 'C++', icon: 'C++', count: 5, filter: 'C++', tone: 'text-amber-400' },
  { name: 'JavaScript', icon: 'JS', count: 6, filter: 'JavaScript', tone: 'text-amber-400' },
  { name: 'React.js', icon: '⚛', count: 4, filter: 'React', tone: 'text-amber-400' },
  { name: 'Node.js', icon: 'JS', count: 4, filter: 'Node.js', tone: 'text-amber-400' },
  { name: 'Express.js', icon: 'Ex', count: 4, filter: 'Express.js', tone: 'text-amber-400' },
  { name: 'MySQL', icon: 'My', count: 2, filter: 'MySQL', tone: 'text-amber-400' },
  { name: 'MongoDB', icon: 'M', count: 2, filter: 'MongoDB', tone: 'text-amber-400' },
  { name: 'Data Warehousing', icon: 'DW', filter: 'Data Warehousing', tone: 'text-amber-400' },
  { name: 'Git', icon: '⑂', count: 8, filter: 'Git', tone: 'text-amber-400' },
  { name: 'GitHub', icon: 'GH', count: 2, filter: 'GitHub', tone: 'text-amber-400' },
  { name: 'Visual Studio Code', icon: '<>', filter: 'Visual Studio Code', tone: 'text-amber-400' },
  { name: 'REST APIs', icon: '{ }', filter: 'REST APIs', tone: 'text-amber-400' },
  { name: 'IBM Watsonx', icon: 'W', filter: 'IBM Watsonx', tone: 'text-amber-400' },
  { name: 'n8n', icon: 'n8n', filter: 'n8n', tone: 'text-amber-400' },
];



// featured: true  -> large card with preview image
// featured: false -> compact row with number + meta label
export const PROJECTS = [
  {
    id: 'ai-innovation-planner',
    featured: true,
    title: 'AI Innovation Planner',
    category: 'ai',
    categoryLabel: 'AI / LLM',
    skills: ['React', 'AI', 'Node.js'],
    summary:
      'AI-powered web application to generate, organize, and develop business ideas with pitch deck creation and roadmap generation.',
    tags: ['React', 'AI', 'Node.js', 'PDF Export'],
    image: smartpreview,
    imageAlt: 'AI Innovation Planner preview',
    github: 'https://github.com/anspriya/AI-Innovation-Planner',
    spec: {
      category: 'AI / LLM · ARCHITECTURE SPEC',
      arch: 'React frontend paired with a Node.js/Express backend and MongoDB persistence, integrating IBM Watsonx.ai for idea generation, roadmap planning, and pitch decks alongside JWT authentication and PDF export.',
      features: [
        'AI-assisted business idea generation and saved idea management',
        'Automated pitch deck creation and milestone roadmap generation',
        'JWT user authentication and one-click PDF export',
      ],
      stack: ['React', 'AI', 'Node.js', 'PDF Export', 'Authentication','MongoDB'],
    },
  },
  {
    id: 'ecommerce-chatbot',
    featured: true,
    title: 'E-commerce Chatbot',
    category: 'ai',
    categoryLabel: 'AI / LLM',
    skills: ['Flask', 'React', 'SQL', 'AI'],
    summary:
      'Conversational chatbot built with Flask, SQLite, React, and TailwindCSS to assist product discovery and customer support.',
    tags: ['Flask', 'React', 'SQLite'],
    image: ecommercepreview,
    imageAlt: 'E-commerce Chatbot preview',
    github: 'https://github.com/anspriya/ecommerce-chatbot',
    spec: {
      category: 'AI / LLM · ARCHITECTURE SPEC',
      arch: 'Python Flask API backed by SQLite for product catalog and persistence, paired with a React + TailwindCSS storefront chat UI with user authentication and session history.',
      features: [
        'Guided product discovery and catalog lookup via conversational queries',
        'User authentication with saved chat history',
        'Responsive React + TailwindCSS chat interface backed by Flask & SQLite',
      ],
      stack: ['Flask', 'React', 'Tailwind', 'SQLite'],
    },
  },
  {
    id: 'youtube-analytics',
    featured: true,
    title: 'YouTube Analytics Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack',
    skills: ['React', 'Node.js', 'AI'],
    summary:
      'Full-stack analytics comparing YouTube Shorts vs long-form video content with dashboards and TensorFlow.js insights.',
    tags: ['React.js', 'Node.js', 'TensorFlow.js'],
    image: youtubepreview,
    imageAlt: 'YouTube Analytics Platform preview',
    github: 'https://github.com/anspriya/Youtube-Analytics-Platform.git',
    spec: {
      category: 'FULL-STACK · ARCHITECTURE SPEC',
      arch: 'React.js analytics dashboard powered by a Node.js / Express API, MongoDB persistence, and the YouTube API for channel, video, and Shorts vs. long-form performance analytics with token-based authentication.',
      features: [
        'Comparative dashboards for YouTube Shorts vs long-form video metrics',
        'YouTube API data aggregation backed by MongoDB',
        'Token-based authentication and request validation across analytics and channel routes',
      ],
      stack: ['React.js', 'Node.js / Express', 'YouTube API', 'MongoDB'],
    },
  },
  {
    id: 'yrc-blood-support',
    featured: false,
    number: '04',
    title: 'YRC Blood Support',
    category: 'fullstack',
    skills: ['React', 'Node.js', 'SQL'],
    summary:
      'Platform connecting blood donors with recipients to facilitate urgent requests and improve efficiency.',
    meta: 'Team Project · Urgent Care',
    github: 'https://github.com/Youth-Red-Cross-VEC/LifeConnect',
    image: yrcpreview,
    imageAlt: 'YRC Blood Support preview',
    spec: {
      category: 'FULL-STACK · ARCHITECTURE SPEC',
      arch: 'Team-built Youth Red Cross web platform for blood donor and request coordination; contributed frontend interfaces across 4–5 pages connecting to a role-based backend API, location matching, and SQL persistence',
      features: [
        'Urgent blood request and donor coordination workflows across admin and donor views',
        'Team-built workflow designed for rapid emergency coordination',
        'Frontend pages built as part of a team to support user flows and request actions',
        'Backend support for authentication, request handling, notifications/matching, and SQL storage'
      ],
      stack: ['Team Project', 'Urgent Care'],
    },
  },
  {
    id: 'restaurant-waitlist',
    featured: false,
    number: '05',
    title: 'Restaurant Waitlist System',
    category: 'systems',
    skills: ['Python', 'SQL'],
    summary:
      'Queue-based application to manage restaurant customer waitlists using core data structures.',
    meta: 'Queue · DSA',
    image: waitlistpreview,
    imageAlt: 'Restaurant Waitlist System preview',
    github: 'https://github.com/anspriya/Restaurant-Waitlist-Management-System.git',
    spec: {
      category: 'SYSTEMS · ARCHITECTURE SPEC',
      arch: 'Full-stack Flask and SQLite waitlist management application featuring FIFO queue ordering, wait-time estimation, a staff dashboard with login and table assignment, and automated SMS/email notifications.',
      features: [
        'Customer waitlist check-in, live position/wait-time tracking, and self-removal',
        'Staff dashboard with login, QR/customer scanner, expiry monitoring, and table assignment',
        'Automated notifications via Twilio SMS and email backed by SQLite'
      ],
      stack: ['Flask', 'SQLite','Twilio'],
    },
  },
  {
    id: 'car-price-prediction',
    featured: false,
    number: '06',
    title: 'Car Price Prediction',
    category: 'ai',
    skills: ['Python', 'AI'],
    summary:
      'ML model built using Python and scikit-learn to predict car prices based on multiple input features.',
    meta: 'Python · scikit-learn',
    github: 'https://github.com/anspriya/Car-Price-Prediction.git',
    image: carpreview,
    imageAlt: 'Car Price Prediction preview',
    spec: {
      category: 'AI / ML · ARCHITECTURE SPEC',
      arch: 'End-to-end Python ML application pairing a scikit-learn regression model (trained and evaluated in Jupyter Notebook and serialized with joblib) with a web interface for real-time car resale price estimation.',
      features: [
        'Feature preprocessing and regression modeling with scikit-learn',
        'Multi-attribute price estimation across mileage, year, and specs',
      ],
      stack: ['Python', 'scikit-learn'],
    },
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/anspriya' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andalpriyadharshini-a-b94519297' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/anspriya/' },
];
