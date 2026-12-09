// Writes src/lib/page-dates.json: for each sitemap route, the date of the
// last git commit that touched the files that make up that page.
// Vercel builds do not include git history, so the dates are generated
// here and committed. Run after committing page changes:
//   node scripts/page-dates.mjs && git add src/lib/page-dates.json
import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

const TIERS = "src/lib/tiers.ts";
const GUIDES = "src/lib/guides.ts";

export const ROUTES = {
  "/": ["src/app/page.tsx", TIERS],
  "/services": ["src/app/services/page.tsx", TIERS],
  "/services/fix-a-leak": ["src/app/services/fix-a-leak/page.tsx", TIERS],
  "/services/digital-arm": ["src/app/services/digital-arm/page.tsx", TIERS],
  "/services/one-front-door": ["src/app/services/one-front-door/page.tsx", TIERS],
  "/about": ["src/app/about/page.tsx"],
  "/guides": ["src/app/guides/page.tsx", GUIDES],
  "/guides/missed-call-checklist": ["src/app/guides/missed-call-checklist/page.tsx", GUIDES],
  "/guides/front-office-checklist": ["src/app/guides/front-office-checklist/page.tsx", GUIDES],
  "/guides/quote-follow-up-checklist": ["src/app/guides/quote-follow-up-checklist/page.tsx", GUIDES],
  "/guides/texting-customers-casl": ["src/app/guides/texting-customers-casl/page.tsx", GUIDES],
  "/trades/hvac": ["src/app/trades/hvac/page.tsx", "src/components/TradePage.tsx"],
  "/trades/plumbing": ["src/app/trades/plumbing/page.tsx", "src/components/TradePage.tsx"],
  "/contact": ["src/app/contact/page.tsx", "src/components/ContactForm.tsx"],
  "/privacy": ["src/app/privacy/page.tsx"],
  "/terms": ["src/app/terms/page.tsx"],
};

const dates = {};
for (const [route, files] of Object.entries(ROUTES)) {
  const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", ...files], { encoding: "utf8" }).trim();
  if (!out) throw new Error(`No commit found for ${route}; commit the page first.`);
  dates[route] = out;
}
writeFileSync("src/lib/page-dates.json", JSON.stringify(dates, null, 2) + "\n");
console.log(dates);
