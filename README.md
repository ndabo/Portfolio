# N'Famara Dabo, portfolio

Next.js 16, React 19, TypeScript and Tailwind CSS. Every page is prerendered.

## Run it

```bash
npm ci
npm run dev
```

## Edit it

| To change | Open |
| --- | --- |
| Projects and case studies | `lib/projects.ts` |
| Experience and skills | `lib/profile.ts` |
| Email, links and site address | `lib/site.ts` |
| Colors | `app/globals.css` |
| PJM chart data | `lib/data/pjm-backtest.json` |
| Resume | `public/resume.pdf` (leave out your phone number and address) |

A new entry in `lib/projects.ts` gets its own page, sitemap entry and link preview image.

## Check it

```bash
npm run lint
npm run build
npm run typecheck
npm test
```

The browser tests need a build first. They cover accessibility, layout on desktop and mobile,
broken links, the resume and the PJM figures. CI runs the same checks.

## Deploy

Vercel sets the site address from the project's production domain. Set `NEXT_PUBLIC_SITE_URL`
to override it.
