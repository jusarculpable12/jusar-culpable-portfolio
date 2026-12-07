# Jusar Culpable Portfolio

Personal portfolio built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Pages: `/`, `/projects`, and `/tech-stack`. Project entries are in `data/projects.ts`; technology categories are in `data/tech-stack.ts`.

## SEO and deployment

When the public site URL is known, set `NEXT_PUBLIC_SITE_URL` to its HTTPS origin (for example, `https://example.com`) in the deployment environment. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` is used automatically if that variable is absent. The site then emits canonical URLs, an indexable robots policy, and a sitemap for its three routes. Until a production URL exists, it avoids advertising a placeholder domain or allowing preview URLs to be indexed.

Run `npm run build` before deploying. The pages use a system font stack and do not fetch Google Fonts at build time.
