export interface Project {
  id: string;
  title: string;
  badge: string;
  organization?: string;
  tagline: string;
  summary: string;
  role: string;
  highlights: string[];
  techStack: string[];
  liveUrl: string;
  repoUrl: string;
  liveNote?: string;
  previewImage?: string;
  previewDomain: string;
}

export const projects: Project[] = [
  {
    id: 'behere',
    title: 'BeHere',
    badge: 'Individual Project',
    organization: 'Personal Full-Stack PWA',
    tagline: 'Hyperlocal collective memory archive & time-capsule platform',
    summary:
      'A mobile-first Progressive Web App where residents preserve and explore everyday neighbourhood memories—photos, short videos, and scheduled time-capsule letters—anchored to an interactive district map and enriched with historically grounded AI audio guides.',
    role: 'Sole Architect & Front-End / Full-Stack Developer — designed and implemented the Angular 19 standalone frontend, reactive state architecture, Supabase RLS database, direct media upload pipeline, and serverless Edge Functions.',
    highlights: [
      'Engineered an Angular 19 standalone frontend using Signals, RxJS debounced location autocomplete (Overpass API), a deterministic 5x5 collage canvas, and Mapbox GL JS initialized outside NgZone for smooth performance.',
      'Implemented direct browser-to-Cloudflare R2 media uploads via presigned S3 URLs with client-side validation (5 MB image limit, 60s video limit) and Supabase Row Level Security for timed private and public letter unlocks.',
      'Built a content-hashed AI audio story pipeline combining Google Gemini 2.5 Flash for factual historical context and ElevenLabs TTS with cached MP3 playback.',
    ],
    techStack: [
      'Angular 19',
      'TypeScript',
      'Signals & RxJS',
      'Tailwind CSS',
      'PWA',
      'Supabase',
      'Cloudflare R2',
      'Mapbox GL JS',
      'Gemini 2.5 Flash',
      'ElevenLabs',
    ],
    liveUrl: 'https://behere-64q.pages.dev/',
    repoUrl: 'https://github.com/Tabalamari/behere',
    previewDomain: 'behere-64q.pages.dev',
  },
  {
    id: 'bootcamp-connect',
    title: 'Bootcamp Connect',
    badge: 'Group Project · Team of 3',
    organization: 'TechNative Digital Skills Bootcamp',
    tagline: 'Community discovery & real-time messaging platform for bootcamp learners',
    summary:
      'A full-stack collaborative web application built across 2-week Agile sprints at TechNative Digital, helping bootcamp learners discover peers, filter profiles, and connect through real-time messaging backed by a tested RESTful API.',
    role: 'Back-End & Full-Stack Contributor — developed Node.js and Express.js REST API services, designed and migrated the PostgreSQL schema on Supabase, and engineered automated API test suites.',
    highlights: [
      'Designed and migrated the relational PostgreSQL database schema on Supabase covering user profiles, authentication, discovery search queries, and real-time messaging flows.',
      'Built RESTful API services with Node.js and Express.js, critically verifying architectural assumptions, request validation, authentication tokens, and error resilience.',
      'Engineered and ran automated API test suites across core endpoints while collaborating in 2-week Scrum sprints with daily standups through deployment on Render.',
    ],
    techStack: [
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'Supabase',
      'React',
      'REST APIs',
      'Automated API Testing',
      'Agile / Scrum',
    ],
    liveUrl: 'https://bootcamp-connect-staging.onrender.com',
    repoUrl: 'https://github.com/Tabalamari/Bootcamp-Group-Project',
    previewDomain: 'bootcamp-connect-staging.onrender.com',
    liveNote:
      'Hosted on Render free tier — the first request may take 30–50 seconds while the server wakes up.',
  },
];
