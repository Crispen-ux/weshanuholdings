# Weshanu Holdings website

Next.js (App Router) site for Weshanu Holdings (Pty) Ltd. All content is statically generated, so it deploys cleanly to Vercel.

## Local development

1. `npm install`
2. Copy `.env.example` to `.env.local` and set `LEAD_WEBHOOK_URL` if you want form submissions forwarded (Zapier, Make or your CRM).
3. `npm run dev`

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository. Vercel detects Next.js automatically; no build overrides are needed.
3. Add these environment variables in **Project Settings → Environment Variables** (Production, and Preview if you want forms to work on preview deployments):
   - `LEAD_WEBHOOK_URL` — POST endpoint that receives enquiry and article sign-up JSON (`name`, `email`, `company`, `interest`, `message`, `consent`, `at`). Without it, the form displays a fallback asking people to email `brian@weshanuholdings.co.za`.
   - `NEXT_PUBLIC_SITE_URL` — your live URL, e.g. `https://weshanuholdings.co.za`. Used for canonical URLs, Open Graph, `robots.txt` and `sitemap.xml`.
4. Click **Deploy**. After deployment, point your domain to Vercel and set `NEXT_PUBLIC_SITE_URL` to that domain if it differs.

To verify before pushing: `npm run build` (should generate 38 static pages, including `/_not-found`).

## Content

- **Articles:** add `content/<slug>.md` and list the slug, title, category and summary in `lib/posts.json`. Each category needs a matching key in `lib/seo-content.json` (otherwise the FAQ section falls back to the home page copy). The article goes live on the next build.
- **Projects:** edit `lib/projects.ts` and add matching FAQ copy in `lib/seo-content.json`.
- **Theme:** colours and base styles are in `app/globals.css`.
