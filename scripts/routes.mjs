// Sitemap routes and the source files that make up each page. Shared by
// scripts/page-dates.mjs (sitemap dates) and scripts/indexnow.mjs
// (which URLs changed in a deploy). Add new pages here.

const TIERS = "src/lib/tiers.ts";
const GUIDES = "src/lib/guides.ts";
const GUIDE_PAGE = "src/components/GuideChecklist.tsx";
const guide = (slug) => [`src/app/guides/${slug}/page.tsx`, GUIDES, GUIDE_PAGE];

export const ROUTES = {
  "/": ["src/app/page.tsx", TIERS],
  "/services": ["src/app/services/page.tsx", TIERS],
  "/services/fix-a-leak": ["src/app/services/fix-a-leak/page.tsx", TIERS],
  "/services/digital-arm": ["src/app/services/digital-arm/page.tsx", TIERS],
  "/services/one-front-door": ["src/app/services/one-front-door/page.tsx", TIERS],
  "/about": ["src/app/about/page.tsx"],
  "/guides": ["src/app/guides/page.tsx", GUIDES],
  "/guides/missed-call-checklist": guide("missed-call-checklist"),
  "/guides/front-office-checklist": guide("front-office-checklist"),
  "/guides/quote-follow-up-checklist": guide("quote-follow-up-checklist"),
  "/guides/texting-customers-casl": guide("texting-customers-casl"),
  "/guides/asking-for-google-reviews": guide("asking-for-google-reviews"),
  "/guides/after-hours-call-coverage": guide("after-hours-call-coverage"),
  "/trades/hvac": ["src/app/trades/hvac/page.tsx", "src/components/TradePage.tsx"],
  "/trades/plumbing": ["src/app/trades/plumbing/page.tsx", "src/components/TradePage.tsx"],
  "/contact": ["src/app/contact/page.tsx", "src/components/ContactForm.tsx"],
  "/privacy": ["src/app/privacy/page.tsx"],
  "/terms": ["src/app/terms/page.tsx"],
};
