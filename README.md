# Aloshe Joseph — Personal Digital Presence

A long-term, content-driven personal website, project archive, and learning record built with React, TypeScript, and Vite.

## Project Structure

```text
src/
├── data/               # Edit content here without touching UI components
│   ├── site.ts         # Identity, bio, education & about narrative
│   ├── projects.ts     # Project archive & project detail entries
│   ├── skills.ts       # Categorized skills & technologies
│   ├── experience.ts   # Education, freelance, internships, certifications
│   └── exploring.ts    # Currently exploring topics & contact channels
├── types/
│   └── content.ts      # TypeScript interfaces for all content files
├── components/         # Reusable UI primitives (Header, Footer, SectionShell, ProjectPreview)
├── sections/           # Modular page sections (Hero, About, Projects, Skills, Experience, Exploring, Contact)
├── pages/              # Route views (HomePage, ProjectDetailPage)
├── hooks/              # Theme persistence & scroll reveal hooks
└── styles/             # Design tokens and global editorial stylesheet
```

## Updating Content

- **Add a project**: Add an entry to `src/data/projects.ts`. Place optional screenshots inside `public/projects/` and reference them via `imageSrc: '/projects/your-image.png'`.
- **Update skills**: Edit `src/data/skills.ts`.
- **Add experience / certifications**: Edit `src/data/experience.ts`.
- **Update current learning focus & contact links**: Edit `src/data/exploring.ts`.
- **Update bio or add a portrait**: Edit `src/data/site.ts`.

## Commands

```bash
npm run dev      # Start local development server
npm run build    # Type-check and build production bundle
npm run preview  # Preview production build locally
```

## Deployment

Configured for zero-config static + SPA deployment on **Vercel** (`vercel.json` handles client-side routing for `/projects/:slug`) and compatible with GitHub Pages / Netlify.
