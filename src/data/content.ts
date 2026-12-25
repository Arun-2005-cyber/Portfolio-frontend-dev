import type { TechName } from '../components/TechIcon';
import type { ProjectInfo } from '../components/Cards';

export const ROTATOR = ['responsive interfaces', 'accessible components', 'Redux-powered apps', 'full-stack features'] as const;

/** Work history from the resume, newest first. */
export const EXPERIENCE = [
  {
    role: 'React Developer',
    company: 'Clayfin Technologies',
    location: 'Chennai, Tamil Nadu',
    period: 'Jan 2026 - Present',
    points: [
      'Developed and maintained features for a React-based banking application using React.js, TypeScript, JavaScript (ES6+), HTML5, CSS3, and SCSS.',
      'Built and maintained reusable, component-based UI with React Hooks, extending the existing frontend architecture across application workflows.',
      'Implemented client-side routing and page navigation using React Router.',
      'Styled and refined user interfaces with Tailwind CSS and SCSS to keep layouts consistent across screens.',
      'Debugged and fixed UI issues and delivered enhancements and feature changes based on functional and business requirements.',
      'Took ownership of web accessibility across application screens following WCAG 2.1 guidelines: identified and resolved issues in semantic HTML, keyboard navigation, focus management, form labels, and interactive elements.',
    ],
    tags: ['React', 'TypeScript', 'React Router', 'Tailwind CSS', 'SCSS', 'WCAG 2.1'],
  },
] as const;

export const PROJECTS: (ProjectInfo & { filters: string[] })[] = [
  {
    id: 'ecommerce',
    art: 'ecom',
    title: 'E-Commerce Website',
    description: 'Full-stack shopping platform with authentication and cart management.',
    points: [
      'User authentication (Login / Signup) with strong form validations.',
      'Add-to-Cart and product management powered by Redux.',
      'Responsive UI built with React & Bootstrap, integrated with Django backend APIs.',
    ],
    tags: ['React', 'Redux', 'Bootstrap', 'Django', 'REST API'],
    badge: 'Major project 1',
    repo: 'https://github.com/Arun-2005-cyber/Major-Project-1',
    filters: ['react', 'django'],
  },
  {
    id: 'social',
    art: 'social',
    title: 'Social Media Application',
    description: 'Full-stack social platform with real-time chat and secure profiles.',
    points: [
      'Login / Signup with Two-Factor Authentication and secure user profiles.',
      'Real-time chat with Socket.io, post uploads, comments and Follow/Unfollow.',
      'Scalable UI with React, Node.js/Express APIs and MongoDB.',
    ],
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io'],
    badge: 'Major project 2',
    repo: 'https://github.com/Arun-2005-cyber/Major-Project-2--Social-media-app-MERN-Stack-',
    filters: ['react', 'node'],
  },
  {
    id: 'electricity',
    art: 'power',
    title: 'Electricity Board Applicants',
    description: 'Applicant management system for electricity connection requests.',
    points: [
      'User authentication for access to applicant records.',
      'Search, filtering and pagination across applicants.',
      'Data visualization of applicant information.',
    ],
    tags: ['React', 'Django', 'MySQL'],
    badge: 'Full-stack project',
    repo: 'https://github.com/Arun-2005-cyber/Mini-Project-13-Electricity-Board-Applicants-DJNGO',
    filters: ['react', 'django'],
  },
];

export const MINI_PROJECTS = [
  { title: 'Digital Resume with Theme', text: 'Interactive resume with light/dark theming.', stack: 'HTML / CSS / JS' },
  { title: 'Live News API', text: 'News feed consuming a live REST API.', stack: 'JavaScript / API' },
  { title: 'To-Do List App', text: 'Task CRUD with persistent state.', stack: 'React' },
] as const;

type Skill = { name: string; icon: TechName; brand: string };
/** `span` is the card width in the 24-column skills grid; `note` shows for skills with no linked project. */
export const SKILL_GROUPS: { title: string; span: 7 | 8 | 9 | 12; note: string; skills: Skill[] }[] = [
  {
    title: 'Core',
    span: 12,
    note: 'is part of my core toolkit.',
    skills: [
      { name: 'HTML5', icon: 'html5', brand: '#E34F26' },
      { name: 'CSS3', icon: 'css3', brand: '#1572B6' },
      { name: 'JavaScript', icon: 'javascript', brand: '#C9A400' },
      { name: 'TypeScript', icon: 'typescript', brand: '#3178C6' },
    ],
  },
  {
    title: 'Frameworks & styling',
    span: 12,
    note: 'is part of my styling and UI toolkit.',
    skills: [
      { name: 'React', icon: 'react', brand: '#149ECA' },
      { name: 'Redux', icon: 'redux', brand: '#764ABC' },
      { name: 'Bootstrap', icon: 'bootstrap', brand: '#7952B3' },
      { name: 'Tailwind CSS', icon: 'tailwind', brand: '#06A5C4' },
      { name: 'jQuery', icon: 'jquery', brand: '#0769AD' },
    ],
  },
  {
    title: 'Backend & data',
    span: 7,
    note: 'is part of my backend toolkit.',
    skills: [
      { name: 'Node.js', icon: 'node', brand: '#4E9A3B' },
      { name: 'Django', icon: 'django', brand: '#1B8A5A' },
      { name: 'MongoDB', icon: 'mongodb', brand: '#3F9A45' },
    ],
  },
  {
    title: 'Workflow',
    span: 9,
    note: 'is part of my development workflow.',
    skills: [
      { name: 'Git', icon: 'git', brand: '#F05032' },
      { name: 'GitHub', icon: 'github', brand: '#8250DF' },
      { name: 'Chrome DevTools', icon: 'chrome', brand: '#4285F4' },
      { name: 'VS Code', icon: 'vscode', brand: '#0078D4' },
    ],
  },
  {
    title: 'AI-assisted development',
    span: 8,
    note: 'is part of my AI-assisted development workflow.',
    skills: [
      { name: 'Claude Code', icon: 'claude', brand: '#D97757' },
      { name: 'Google Antigravity', icon: 'antigravity', brand: '#4285F4' },
    ],
  },
];

type Use = { label: string; to: string };
const E: Use = { label: 'E-Commerce Website', to: '/projects' };
const S: Use = { label: 'Social Media Application', to: '/projects' };
const B: Use = { label: 'Electricity Board Applicants', to: '/projects' };
const N: Use = { label: 'Live News API', to: '/projects' };
const R: Use = { label: 'Digital Resume with Theme', to: '/projects' };
const T: Use = { label: 'To-Do List App', to: '/projects' };
const P: Use = { label: 'This portfolio', to: '/' };
export const SKILL_USAGE: Record<string, Use[]> = {
  React: [E, S, B, T, P],
  TypeScript: [P],
  Bootstrap: [E, P],
  GitHub: [E, S, B],
  JavaScript: [E, S, N, R, T],
  HTML5: [E, S, R],
  CSS3: [E, S, R],
  Redux: [E],
  'Node.js': [S],
  Django: [E, B],
  MongoDB: [S],
};

export const PRINCIPLES = [
  { title: 'Keyboard first', text: 'Every action is reachable, visible, and usable without a pointer.' },
  { title: 'Meaningful structure', text: 'Headings, labels, landmarks, and alternative text give content context.' },
  { title: 'Clear perception', text: 'Readable contrast and information that does not rely on color alone.' },
  { title: 'Motion with choice', text: 'Transitions respect reduced-motion preferences and never block content.' },
] as const;
