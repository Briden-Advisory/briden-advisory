// Sitemap routes and the source files that make up each page. Shared by
// scripts/page-dates.mjs (sitemap dates) and scripts/indexnow.mjs
// (which URLs changed in a deploy). Add new pages here.

const TIERS = "src/lib/tiers.ts";
const TIER_CARDS = "src/components/TierPricing.tsx";
const TIER_PAGE = "src/components/TierPage.tsx";
const DEMO = ["src/lib/demos.ts", "src/components/DemoPlayer.tsx", "src/components/DemoSection.tsx"];
const CTA = "src/components/AssessmentCta.tsx";
const GUIDES = "src/lib/guides.ts";
const GUIDE_PAGE = "src/components/GuideChecklist.tsx";
const SOLUTION_PAGE = ["src/components/SolutionPage.tsx", "src/lib/solutions.ts", TIERS, CTA];
const solution = (slug) => [`src/app/solutions/${slug}/page.tsx`, ...SOLUTION_PAGE];
const ARTICLE_PAGE = "src/components/GuideArticle.tsx";
const CALC = ["src/lib/costCalculators.ts", "src/components/CostCalculator.tsx", "src/components/CalculatorPage.tsx", CTA];
const article = (slug) => [`src/app/guides/${slug}/page.tsx`, GUIDES, ARTICLE_PAGE, CTA];
const guide = (slug) => [`src/app/guides/${slug}/page.tsx`, GUIDES, GUIDE_PAGE, CTA];

export const ROUTES = {
  "/": ["src/app/page.tsx", TIERS, TIER_CARDS, CTA, ...DEMO],
  "/services": ["src/app/services/page.tsx", TIERS, TIER_CARDS, "src/components/TierChooser.tsx", CTA],
  "/services/fix-a-leak": ["src/app/services/fix-a-leak/page.tsx", TIERS, TIER_CARDS, TIER_PAGE, CTA, ...DEMO],
  "/services/digital-arm": ["src/app/services/digital-arm/page.tsx", TIERS, TIER_CARDS, TIER_PAGE, CTA, ...DEMO],
  "/services/one-front-door": ["src/app/services/one-front-door/page.tsx", TIERS, TIER_CARDS, TIER_PAGE, CTA, ...DEMO],
  "/about": ["src/app/about/page.tsx", CTA],
  "/guides": ["src/app/guides/page.tsx", GUIDES, "src/lib/costCalculators.ts", CTA],
  "/guides/missed-call-checklist": guide("missed-call-checklist"),
  "/guides/front-office-checklist": guide("front-office-checklist"),
  "/guides/quote-follow-up-checklist": guide("quote-follow-up-checklist"),
  "/guides/texting-customers-casl": guide("texting-customers-casl"),
  "/guides/asking-for-google-reviews": guide("asking-for-google-reviews"),
  "/guides/after-hours-call-coverage": guide("after-hours-call-coverage"),
  "/guides/stop-losing-jobs-to-missed-calls": article("stop-losing-jobs-to-missed-calls"),
  "/guides/what-to-automate-first": article("what-to-automate-first"),
  "/guides/using-ai-safely": article("using-ai-safely"),
  "/calculators": ["src/app/calculators/page.tsx", "src/lib/costCalculators.ts", CTA],
  "/calculators/missed-calls": ["src/app/calculators/missed-calls/page.tsx", ...CALC],
  "/calculators/admin-time": ["src/app/calculators/admin-time/page.tsx", ...CALC],
  "/calculators/slow-replies": ["src/app/calculators/slow-replies/page.tsx", ...CALC],
  "/trades/hvac": ["src/app/trades/hvac/page.tsx", "src/components/TradePage.tsx", CTA],
  "/trades/plumbing": ["src/app/trades/plumbing/page.tsx", "src/components/TradePage.tsx", CTA],
  "/solutions/ai-consultant-vaughan": solution("ai-consultant-vaughan"),
  "/solutions/after-hours-enquiries": solution("after-hours-enquiries"),
  "/solutions/quote-follow-up": solution("quote-follow-up"),
  "/solutions/automated-review-requests": solution("automated-review-requests"),
  "/solutions/online-booking-reminders": solution("online-booking-reminders"),
  "/quiz": ["src/app/quiz/page.tsx", "src/components/Quiz.tsx", "src/lib/quiz.ts", CTA],
  "/contact": ["src/app/contact/page.tsx", "src/components/ContactForm.tsx", "src/lib/offers.ts", TIERS],
  "/privacy": ["src/app/privacy/page.tsx"],
  "/terms": ["src/app/terms/page.tsx"],
};
