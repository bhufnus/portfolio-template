# Brian Hufnus — portfolio

Personal site for Brian Hufnus, Software Engineer II at Northwestern Mutual.

Live site: [https://brian-hufnus-portfolio.onrender.com](https://brian-hufnus-portfolio.onrender.com)

## Stack

- Next.js 15, React 19, TypeScript
- Tailwind CSS
- Content in `config/site.ts`

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run lint
npm run build
```

## Content

Edit `config/site.ts` for identity, experience, projects, skills, and SEO.

Public Northwestern Mutual copy stays at titles, dates, stack, and sanitized enterprise work. Do not add product names, screenshots, client data, or unpublished metrics.

Featured projects, in hiring order:

1. Ares Expedition
2. Project Ink Time
3. Wall Designer

## Contact form

The form posts to `/api/contact`, which forwards to `DISCORD_WEBHOOK_URL`. The displayed address is `brian.hufnus@gmail.com`.

## Deploy

The current host is Render. After merging, redeploy so the live site matches this repo.
