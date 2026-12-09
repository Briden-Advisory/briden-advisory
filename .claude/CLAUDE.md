# Briden Advisory website: project notes

Marketing website for Briden Advisory (https://bridenadvisory.com), an AI consulting practice for small businesses in the Greater Toronto Area, founded by Chris Briden. See `README.md` for running and deploying.

## Stack
- Next.js (App Router) with React and TypeScript
- Tailwind CSS v4 (`@tailwindcss/postcss`, `@tailwindcss/typography`)
- `lucide-react` icons, `sonner` toasts
- Resend for contact-form email (`src/app/api/contact/route.ts`)
- Hosted on Vercel; `main` deploys to production

## Structure
- `src/app/`: pages (home, about, contact, privacy, terms, services and its three tier pages), `sitemap.ts`, `robots.ts`, `layout.tsx` (site metadata and JSON-LD)
- `src/components/`: `Navbar`, `Footer`, `ContactForm`
- `public/`: favicon, Chris Briden photo, tier icons

## Conventions
- Primary call to action is "Book a conversation".
- Service tiers: Fix a Leak, Digital Arm, One Front Door. Keep contact-form options aligned with these tiers.
- Location framing is Greater Toronto Area first.
- Do not invent clients, results, numbers or claims in site copy.

## Secrets
- `RESEND_API_KEY` and optional `CONTACT_TO_EMAIL` live in `.env.local` (gitignored) and in Vercel project settings. Never commit keys or put them in these notes.

## Workflow
- Work on a branch and open a pull request; do not push straight to `main`, because it deploys the live site.
- Run `npm run build` before opening a pull request.
- Sitemap dates come from `src/lib/page-dates.json`. After committing page changes, run `node scripts/page-dates.mjs` and commit the updated file (Vercel builds have no git history).
- New pages go in `scripts/routes.mjs` (the files that make up each route) and in `src/app/sitemap.ts`.
- Guides: add each to `src/lib/guides.ts` with real `published` and `updated` dates (not build dates); change `updated` only when the guide's wording changes. Guide pages show the byline and Article schema from those dates.
- IndexNow: `scripts/indexnow.mjs <from> <to>` submits only the changed, live URLs. The post-deploy workflow is in `docs/indexnow-workflow.yml` until it is copied to `.github/workflows/`.
- Put unpublished copy for review in a `drafts/` folder (Next.js does not serve it) and do not link it until approved.
