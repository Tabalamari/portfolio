export interface SkillCategory {
  label: string;
  items: string[];
}

export interface ExperienceItem {
  company: string;
  location: string;
  period: string;
  role: string;
  context?: string;
  techStack: string[];
  highlights: string[];
  kind: 'bootcamp' | 'commercial';
}

export interface TrainingItem {
  institution: string;
  location?: string;
  period: string;
  program: string;
  details: string[];
}

export interface LanguageItem {
  name: string;
  level: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'linkedin' | 'github' | 'gitlab';
}

export const cvData = {
  name: 'Marianna Tabala',
  role: 'Front-End Web Developer',
  headline: 'Front-End Developer · Angular, TypeScript, React',
  stackFocus: 'Angular · TypeScript · React · RESTful APIs · Node.js & PostgreSQL',
  location: 'Brighton & Hove, UK',
  email: 'tabalamari@gmail.com',
  cvPdfFilename: 'Marianna Tabala - Front-End Developer CV.pdf',
  cvPdfPath: '/Marianna%20Tabala%20-%20Front-End%20Developer%20CV.pdf',
  heroSummary:
    'Front-End Developer with commercial experience delivering production Angular, TypeScript, and React applications—complemented by hands-on back-end API engineering with Node.js, Express.js, PostgreSQL, and Supabase.',
  summary:
    'Front-End Developer with commercial experience delivering production web applications using Angular, TypeScript, and modern JavaScript, complemented by hands-on full-stack back-end engineering (Node.js, Express.js, PostgreSQL). Demonstrable depth in architecting modular Angular component systems, dynamic form builders, robust validation, and reactive state management (RxJS), alongside seamless RESTful API integration. Adept at AI-assisted development with critical judgement to verify generated outputs and safeguard data integrity. Experienced in 2-week Agile sprint environments collaborating closely with Business Analysts, QA engineers, and stakeholders.',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/marianna-tabala-b6b956203/',
      handle: 'in/marianna-tabala',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Tabalamari',
      handle: 'github.com/Tabalamari',
      icon: 'github',
    },
    {
      label: 'GitLab',
      href: 'https://gitlab.com/tabalamari',
      handle: 'gitlab.com/tabalamari',
      icon: 'gitlab',
    },
  ] as SocialLink[],
  skills: [
    {
      label: 'Front-End',
      items: [
        'Angular',
        'TypeScript',
        'JavaScript (ES6+)',
        'RxJS',
        'Angular Material (CDK)',
        'React',
        'Redux',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
        'Bootstrap',
        'Responsive Web Design',
        'Web Accessibility (a11y)',
      ],
    },
    {
      label: 'Back-End & APIs',
      items: [
        'RESTful API Design & Integration',
        'Node.js',
        'Express.js',
        'HTTP Protocols',
        'API Authentication & Error Handling',
        'Back-End Service Architecture (OOP / Java-ready)',
        'Python (basics)',
      ],
    },
    {
      label: 'Databases & Data',
      items: [
        'PostgreSQL',
        'Supabase',
        'MySQL',
        'MongoDB',
        'Relational Schema Design',
        'Database Migrations',
        'Data Validation',
      ],
    },
    {
      label: 'Testing & Tooling',
      items: [
        'Automated API Testing',
        'Debugging & Issue Triage',
        'Git',
        'GitHub',
        'GitLab',
        'Bitbucket',
        'Postman',
        'npm',
        'Vite',
        'Jira',
        'Figma',
        'VS Code',
      ],
    },
    {
      label: 'Practices & Delivery',
      items: [
        'Agile / Scrum (2-Week Sprints)',
        'AI-Assisted Development & Verification',
        'Peer Code Review',
        'Component-Driven Architecture',
        'Cross-Browser Compatibility',
        'Stakeholder & QA Collaboration',
      ],
    },
  ] as SkillCategory[],
  experience: [
    {
      company: 'TechNative Digital',
      location: 'Brighton, UK',
      period: 'Sep 2026 – Nov 2026',
      role: 'Software Development Skills Bootcamp — Bootcamp Connect',
      context: 'Intensive software engineering bootcamp focused on Agile team delivery and full-stack architecture.',
      techStack: [
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Supabase',
        'React',
        'Automated API Testing',
      ],
      highlights: [
        'Scaffolded and built back-end RESTful API services in Node.js and Express.js, critically reviewing, debugging, and verifying data validation and error resilience.',
        'Designed and migrated the relational PostgreSQL schema on Supabase for user authentication, discovery search queries, and real-time messaging.',
        'Engineered and executed automated API test suites across core endpoints covering request schemas, payload integrity, auth tokens, and error handling.',
        'Collaborated in 2-week Agile sprints with daily standups from technical estimation through deployment on Render.',
      ],
      kind: 'bootcamp',
    },
    {
      company: 'SEVEN Collab',
      location: 'Lviv, Ukraine',
      period: 'Mar 2022 – Jun 2022',
      role: 'Front-End Web Developer',
      context:
        'Custom software development consultancy delivering scalable web and mobile solutions for international clients.',
      techStack: ['Angular', 'TypeScript', 'JavaScript', 'React', 'HTML5', 'CSS3'],
      highlights: [
        'Engineered and optimized responsive, accessible UI across 15+ production pages and components on an Angular platform.',
        'Collaborated within a 10-person cross-functional Agile team alongside BAs and QA engineers to clarify user stories, validate edge cases, and pass sprint acceptance.',
        'Delivered user-facing financial and verification features, including client-side validation and updates to a production React tax calculation widget.',
        'Diagnosed and resolved front-end and API integration issues across staging and production while participating in peer code reviews.',
      ],
      kind: 'commercial',
    },
    {
      company: 'ITOP1000',
      location: 'Kyiv, Ukraine',
      period: 'Dec 2021 – Feb 2022',
      role: 'Front-End Web Developer',
      context:
        'Web and mobile software engineering agency specialising in modern front-end and full-stack solutions.',
      techStack: ['Angular', 'TypeScript', 'Angular Material CDK', 'RxJS', 'REST APIs'],
      highlights: [
        'Architected and built a dynamic drag-and-drop form builder in Angular with Angular Material CDK and TypeScript featuring 8+ reusable form field components.',
        'Engineered reactive state management and data flow using RxJS observables and modular Angular services for real-time form state integrity.',
        'Implemented configurable layout and styling controls allowing users to dynamically structure and validate complex form schemas.',
        'Applied strict TypeScript typing and Angular best practices while resolving cross-browser rendering defects.',
      ],
      kind: 'commercial',
    },
    {
      company: 'BerlinGO',
      location: 'Kyiv, Ukraine',
      period: 'Mar 2021 – Nov 2021',
      role: 'Front-End Web Developer',
      context:
        'EdTech start-up building an online platform to streamline university applications in Germany.',
      techStack: ['React', 'JavaScript', 'Tailwind CSS', 'Git', 'Figma'],
      highlights: [
        'Developed responsive, accessible web interfaces from scratch across 25+ application pages, translating Figma designs with React and Tailwind CSS.',
        'Built interactive data visualisations for tracking university admission progress and customisable task-management checklists.',
        'Delivered features in fortnightly Agile sprints within a 3-person engineering team, maintaining disciplined Git commits and code reviews.',
      ],
      kind: 'commercial',
    },
  ] as ExperienceItem[],
  training: [
    {
      institution: 'DAN.IT Education Training Centre',
      location: 'Kyiv, Ukraine',
      period: 'Sep 2019 – Dec 2020',
      program: 'Front-End Web Developer Programme',
      details: [
        'Comprehensive front-end engineering programme covering HTML5, CSS3, JavaScript (ES6+), React, Redux, Node.js, and Agile Scrum teamwork.',
      ],
    },
    {
      institution: 'Code First Girls, Coursera & MET College',
      location: 'Brighton, UK / Online',
      period: 'Sep 2023 – Apr 2025',
      program: 'Short Courses & Continuous Professional Development',
      details: [
        'Data & SQL Kickstarter, Interactive Websites, and Git/GitHub Tech Tasters — Code First Girls (Jan – Apr 2025).',
        'Crash Course on Python by Google — Coursera (Mar 2025).',
        'English Language Study Course — MET College, Brighton (Sep 2023 – Apr 2024).',
      ],
    },
  ] as TrainingItem[],
  education: {
    degree: "Specialist Degree (UK Master's equivalent)",
    field: 'German Philology',
    institution: 'Kyiv National Linguistic University',
    location: 'Kyiv, Ukraine',
  },
  languages: [
    { name: 'English', level: 'Professional Working Proficiency' },
    { name: 'Ukrainian', level: 'Native' },
    { name: 'Russian', level: 'Native' },
    { name: 'German', level: 'Upper-Intermediate' },
  ] as LanguageItem[],
};
