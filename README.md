# Eyad Ayoub Portfolio

Personal portfolio website.

## Tech

- React + TypeScript
- Vite
- Deploy: Vercel (connected to GitHub)

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The build also renders the page into `dist/index.html` (`scripts/prerender.mjs`), so the content
is readable without JavaScript. `404.html` is the not-found page.

## Quality

```bash
npm run lint
npm run format
npm run typecheck
```

## Editing content

Jobs, projects, Hall of Fame, certifications, skills and contact details all live in
`src/data/portfolioData.ts`. The sections and the hero terminal both read from it.

## SEO and headers

- `scripts/site.js` holds the live URL used by the SEO scripts
- `scripts/update-vercel-headers.js` writes the security headers in `vercel.json`

- `public/robots.txt`
- `public/sitemap.xml`
