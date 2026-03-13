import type {  Experience, Skill, Certification } from '../types/types';

export const TYPING_ROLES: string[] = [
  'Senior Frontend Developer',
  'React.js Specialist',
  'TypeScript Specialist',
  'AEM Integration Expert',
  'NODE JS Developer',
];
export const NAV_LINKS = ["About", "Skills", "Experience", "Certifications", "Contact"];
export const ALL_CATEGORIES = ['All', 'Enterprise', 'FinTech', 'Product', 'CMS'];

export const SKILLS: Skill[] = [
  { category: 'Frontend Core', icon: '◈', items: ['React.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'SASS/SCSS'] },
  { category: 'State & Data', icon: '◉', items: ['Redux', 'Redux Toolkit', 'GraphQL', 'RESTful APIs', 'Context API'] },
  { category: 'Frameworks', icon: '◇', items: ['Node.js','Next.js', 'Electron.js', 'Express.js', 'AEM'] },
  { category: 'Styling', icon: '◈', items: ['Taiwind CSS','Material UI', 'Tachyon CSS', 'Responsive Design', 'WCAG Accessibility'] },
  { category: 'Cloud & AI', icon: '◎', items: ['Microsoft Azure', 'Azure AI', 'CI/CD Pipelines', 'Jenkins'] },
  { category: 'Testing & Tools', icon: '◆', items: ['Jest', 'Mocha', 'React Testing Library', 'Git', 'JIRA', 'Agile/Scrum'] },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Senior React Developer',
    company: 'NEOM | STC — via Tata Consultancy Services',
    location: 'Riyadh, Saudi Arabia',
    period: 'Dec 2023 – Jan 2025',
    bullets: [
      'Architected high-performance React.js components for NEOM`s enterprise web platform serving millions globally.',
'Led migration of legacy JavaScript modules to TypeScript, reducing runtime bugs by 30%.',
      'Implemented Redux Toolkit for state management, optimizing re-renders across large-scale applications.',
      'Built reusable, accessible UI component libraries reducing development time by 25%.',
      'Integrated RESTful APIs and GraphQL endpoints for seamless frontend-backend communication.',
    ],
  },
  {
    role: 'Senior Web Developer / Frontend Lead',
    company: 'Tata Consultancy Services',
    location: 'India',
    period: 'Dec 2013 – Present',
    bullets: [
      'Developed enterprise web applications using React.js, JavaScript, HTML5, CSS3, and SASS across Fortune 500 clients.',
      'Integrated AEM with React.js to deliver dynamic content-managed platforms for global clients.',
      'Built Node.js backend services and RESTful APIs ensuring full end-to-end delivery ownership.',
      'Optimized web performance achieving up to 40% faster load times via lazy loading and code splitting.',
      'Mentored junior developers and conducted technical sessions on React.js best practices.',
    ],
  },
];



export const CERTIFICATIONS: Certification[] = [
  { title: 'Microsoft Certified: Azure AI Engineer Associate', issuer: 'Microsoft', icon: '⬡', color: '#0078D4' },
  { title: 'Node.js Certification', issuer: 'OpenJS Foundation', icon: '⬡', color: '#339933' },
];