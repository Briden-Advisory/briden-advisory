// The published guides. Titles and descriptions are the approved page
// metadata; the guide pages, the /guides hub, the footer and the contact
// form's thank-you message all read from this list.
//
// `published` and `updated` are real dates, not build dates: `published`
// is the commit that first added the guide page, and `updated` is the
// last commit that changed the guide's own wording (not refactors or
// metadata moves). Change `updated` only when the guide's content changes.

import { SITE_URL } from "@/lib/seo";

export type Guide = {
  href: string;
  title: string;
  description: string;
  // ISO 8601 with offset.
  published: string;
  updated: string;
  // "article" guides are written pieces with an FAQ; the rest are
  // tick-box checklists.
  kind?: "article";
};

export const MISSED_CALL_GUIDE: Guide = {
  href: "/guides/missed-call-checklist",
  title: "The enquiry you answered too late",
  description:
    "A short checklist for trades, home services and other appointment-based businesses to see where written enquiries wait for an answer, and where quotes and follow-up slip.",
  // Added in d1771f7; wording last changed in 1ba1369.
  published: "2026-12-08T13:37:03-05:00",
  updated: "2026-12-09",
};

export const FRONT_OFFICE_GUIDE: Guide = {
  href: "/guides/front-office-checklist",
  title: "Front office checklist for owner-operators",
  description:
    "Could a front office run while you work? A short checklist for owner-operators of appointment-based businesses: calls, bookings, enquiries, invoicing and ownership.",
  // Added in d1771f7; wording last changed in 0de091f.
  published: "2026-12-08T13:37:03-05:00",
  updated: "2026-12-09",
};

export const QUOTE_FOLLOW_UP_GUIDE: Guide = {
  href: "/guides/quote-follow-up-checklist",
  title: "Quote follow-up checklist for small business owners",
  description:
    "Most quotes do not get a no. They get silence. A short checklist for small businesses to see whether quotes and follow-up are slipping.",
  // Added in 8bc59fc; wording last changed in 1ba1369.
  published: "2026-12-08T13:47:09-05:00",
  updated: "2026-12-09",
};

export const CASL_GUIDE: Guide = {
  href: "/guides/texting-customers-casl",
  title: "Texting customers in Canada: CASL basics",
  description:
    "A plain-language checklist for small businesses that text or email customers in Canada: consent, identification and unsubscribe, from official sources.",
  // Added in afc8d53; not changed since.
  published: "2026-12-08T21:12:18-05:00",
  updated: "2026-12-09",
};

export const GOOGLE_REVIEWS_GUIDE: Guide = {
  href: "/guides/asking-for-google-reviews",
  title: "Asking for Google reviews the right way",
  description:
    "A plain-language checklist for small businesses that ask customers for Google reviews: who to ask, how to ask, and what Google's review policies do not allow.",
  // Written Dec 8, 2026. If this is first merged on a later day, set
  // both dates to the day it goes live.
  published: "2026-12-08",
  updated: "2026-12-09",
};

export const AFTER_HOURS_GUIDE: Guide = {
  href: "/guides/after-hours-call-coverage",
  title: "Enquiries that arrive after hours",
  description:
    "Who replies when you cannot? A checklist for trades comparing ways to cover enquiries that arrive after hours: holding replies, on-call rotations, outside help and AI assistants.",
  // Written Dec 8, 2026. If this is first merged on a later day, set
  // both dates to the day it goes live.
  published: "2026-12-08",
  updated: "2026-12-09",
};

export const MISSED_CALLS_GUIDE: Guide = {
  href: "/guides/stop-losing-jobs-to-missed-calls",
  title: "Missed calls: how to stop losing jobs when you cannot pick up",
  description:
    "Practical steps for GTA trades and service businesses to stop losing jobs to missed calls: count what you miss, fix the voicemail, reply fast and give callers a way to book.",
  kind: "article",
  // Written Dec 15, 2026.
  published: "2026-12-15",
  updated: "2026-12-15",
};

export const AUTOMATE_FIRST_GUIDE: Guide = {
  href: "/guides/what-to-automate-first",
  title: "What to automate first in a small service business",
  description:
    "A simple way for owners of small service businesses to pick their first automation: list the repeat work, score it, start with one job and keep a person in charge.",
  kind: "article",
  // Written Dec 15, 2026.
  published: "2026-12-15",
  updated: "2026-12-15",
};

export const AI_SAFELY_GUIDE: Guide = {
  href: "/guides/using-ai-safely",
  title: "How a small business can start using AI safely",
  description:
    "Plain-language steps for Canadian small businesses starting with AI: pick a low-risk first job, protect customer information, keep a person approving what goes out.",
  kind: "article",
  // Written Dec 15, 2026.
  published: "2026-12-15",
  updated: "2026-12-15",
};

export const GUIDES: Guide[] = [
  MISSED_CALL_GUIDE,
  FRONT_OFFICE_GUIDE,
  QUOTE_FOLLOW_UP_GUIDE,
  CASL_GUIDE,
  GOOGLE_REVIEWS_GUIDE,
  AFTER_HOURS_GUIDE,
  MISSED_CALLS_GUIDE,
  AUTOMATE_FIRST_GUIDE,
  AI_SAFELY_GUIDE,
];

// Shared structured-data identifiers, so the organization, Chris Briden
// and each guide point at one another instead of repeating themselves.
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const CHRIS_BRIDEN_ID = `${SITE_URL}/about#chris-briden`;

// Calendar date in Toronto, for example "December 8, 2026".
export function formatGuideDate(value: string) {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(value) ? new Date(`${value}T12:00:00-05:00`) : new Date(value);
  return date.toLocaleDateString("en-CA", {
    timeZone: "America/Toronto",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Article structured data for a guide page.
export function guideArticleJsonLd(guide: Guide, headline: string) {
  const url = `${SITE_URL}${guide.href}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description: guide.description,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-CA",
    image: `${SITE_URL}/og-image.png`,
    datePublished: guide.published,
    dateModified: guide.updated,
    author: {
      "@type": "Person",
      "@id": CHRIS_BRIDEN_ID,
      name: "Chris Briden",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "ProfessionalService",
      "@id": ORGANIZATION_ID,
      name: "Briden Advisory",
      url: SITE_URL,
      logo: `${SITE_URL}/apple-touch-icon.png`,
    },
  };
}
