# Briden Advisory website

Source for [bridenadvisory.com](https://bridenadvisory.com), the website of Briden Advisory, an AI consulting practice for small businesses in the Greater Toronto Area.

## Pages

- `/` home
- `/services` overview, plus tier pages `/services/fix-a-leak`, `/services/digital-arm` and `/services/one-front-door`
- `/about`
- `/contact` enquiry form, posted to `/api/contact`
- `/privacy` and `/terms`
- `sitemap.xml` and `robots.txt` are generated from `src/app/sitemap.ts` and `src/app/robots.ts`

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Lucide icons, Sonner toasts, and Resend for contact-form email.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
```

## Environment variables

Set these in `.env.local` for local use, or in the Vercel project settings for production. Never commit them.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Required to send contact-form email through Resend. |
| `CONTACT_TO_EMAIL` | Required. The address that receives enquiries. If it is missing, the contact form returns an error and nothing is sent. |

## Deployment

The site is hosted on Vercel and deploys from the `main` branch, so a merge to `main` goes live. Make changes on a branch and open a pull request.
