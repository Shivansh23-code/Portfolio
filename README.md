# Shivansh Tiwari — Software Engineering Portfolio

A responsive, single-page portfolio focused on production software engineering, backend systems, and selected projects. Built with React, TypeScript, Vite, CSS, and Lucide icons.

## Local development

```sh
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

`npm run build` runs TypeScript checking before creating the production bundle in `dist/`.

## Project layout

- `src/data/content.ts` — profile, experience, case studies, projects, skills, and education content.
- `src/components/` — page sections and navigation.
- `src/index.css` — responsive design system, theme colors, and reduced-motion behavior.
- `src/theme/ThemeProvider.tsx` — centralized light, dark, and system preference handling.
- `index.html` — SEO metadata, structured data, and no-JavaScript summary.
- `public/` — favicon, social sharing image, web manifest, robots policy, and sitemap.

Employer experience is presented as collaborative professional contributions. Product ownership, internal architecture, implementation-specific business rules, and employer screenshots are not included. Personal projects are listed separately from employment contributions.

The current MBG Card India role is listed as **Software Developer**. The portfolio headline remains **Software Engineer — Backend & Distributed Systems**.

## Résumé asset

The portfolio currently has no résumé PDF. When a verified résumé is available, add it to `public/` and add a download link in the header, hero, and contact sections.

## Preview deployment

The project is configured for Vercel static deployment. Use a non-production preview deployment for review. The existing production URL is `https://portfolioshivansh-gamma.vercel.app/`.
