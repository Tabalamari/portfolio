# Marianna Tabala — Front-End Developer Portfolio

Personal portfolio website for **Marianna Tabala**, a Front-End Web Developer based in Brighton & Hove, UK, specialising in **Angular, TypeScript, and React**, with hands-on back-end and API experience in **Node.js, Express.js, PostgreSQL, and Supabase**.

**Live Site:** https://portfolio.tabalamari.workers.dev/

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static output, zero-JS by default)
- **Language:** TypeScript (strict configuration)
- **Styling:** Tailwind CSS v4 with a Light / Dark theme toggle
- **Accessibility & SEO:** Semantic landmarks, skip-to-content navigation, keyboard focus states, Open Graph & Twitter Card metadata, and custom SVG favicon

## Featured Projects

1. **BeHere** — Individual hyperlocal memory archive & time-capsule PWA built with Angular 19 (Standalone, Signals, RxJS), Tailwind CSS, Supabase, Cloudflare R2, Mapbox GL JS, Gemini 2.5 Flash, and ElevenLabs.
   - Live Demo: https://behere-64q.pages.dev/
   - Repository: https://github.com/Tabalamari/behere
2. **Bootcamp Connect** — Group project (team of 3) built at TechNative Digital Skills Bootcamp with Node.js, Express.js, PostgreSQL, Supabase, React, and automated API testing.
   - Live Demo: https://bootcamp-connect-staging.onrender.com
   - Repository: https://github.com/Tabalamari/Bootcamp-Group-Project

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── og-image.svg
│   └── Marianna Tabala - Front-End Developer CV.pdf   # Add PDF CV here
├── src/
│   ├── components/
│   │   ├── ContactSection.astro
│   │   ├── CvSection.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── Navbar.astro
│   │   └── ProjectCard.astro
│   ├── data/
│   │   ├── cv.ts
│   │   └── projects.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Adding the PDF CV

Place the PDF resume file at:

```text
public/Marianna Tabala - Front-End Developer CV.pdf
```

The navigation bar and CV section buttons automatically link to this file for both in-browser viewing and direct download.

## Deployment (Cloudflare Workers / Pages)

This project outputs a static site to `dist/` and is deployed on **Cloudflare Workers (Static Assets)** via `wrangler.jsonc` with automatic GitHub deployments from `main` (`.node-version` set to Node 22 and `public/_headers` configured for security & asset caching):

- **Live URL:** https://portfolio.tabalamari.workers.dev/
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy`
- **Build output directory:** `dist`
- **Optional environment variable:** `SITE_URL` (override if connecting a custom domain)
