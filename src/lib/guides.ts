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
};

export const MISSED_CALL_GUIDE: Guide = {
  href: "/guides/missed-call-checklist",
  title: "Missed-call checklist for small business owners",
  description:
    "Where do the calls go? A short checklist for trades, home services and other appointment-based businesses to see where calls and follow-up are slipping.",
  // Added in d1771f7; wording last changed in 1ba1369.
  published: "2026-12-08T13:37:03-05:00",
  updated: "2026-12-08T20:12:15-05:00",
};

export const FRONT_OFFICE_GUIDE: Guide = {
  href: "/guides/front-office-checklist",
  title: "Front office checklist for owner-operators",
  description:
    "Could a front office run while you work? A short checklist for owner-operators of appointment-based businesses: calls, bookings, enquiries, invoicing and ownership.",
  // Added in d1771f7; wording last changed in 0de091f.
  published: "2026-12-08T13:37:03-05:00",
  updated: "2026-12-08T21:04:56-05:00",
};

export const QUOTE_FOLLOW_UP_GUIDE: Guide = {
  href: "/guides/quote-follow-up-checklist",
  title: "Quote follow-up checklist for small business owners",
  description:
    "Most quotes do not get a no. They get silence. A short checklist for small businesses to see whether quotes and follow-up are slipping.",
  // Added in 8bc59fc; wording last changed in 1ba1369.
  published: "2026-12-08T13:47:09-05:00",
  updated: "2026-12-08T20:12:15-05:00",
};

export const CASL_GUIDE: Guide = {
  href: "/guides/texting-customers-casl",
  title: "Texting customers in Canada: CASL basics",
  description:
    "A plain-language checklist for small businesses that text or email customers in Canada: consent, identification and unsubscribe, from official sources.",
  // Added in afc8d53; not changed since.
  published: "2026-12-08T21:12:18-05:00",
  updated: "2026-12-08T21:12:18-05:00",
};

export const GOOGLE_REVIEWS_GUIDE: Guide = {
  href: "/guides/asking-for-google-reviews",
  title: "Asking for Google reviews the right way",
  description:
    "A plain-language checklist for small businesses that ask customers for Google reviews: who to ask, how to ask, and what Google's review policies do not allow.",
  // Written Dec 8, 2026. If this is first merged on a later day, set
  // both dates to the day it goes live.
  published: "2026-12-08",
  updated: "2026-12-08",
};

export const AFTER_HOURS_GUIDE: Guide = {
  href: "/guides/after-hours-call-coverage",
  title: "After-hours call coverage options for trades",
  description:
    "Who answers when you cannot? A checklist for trades comparing after-hours options: voicemail, call forwarding, on-call rotations, answering services and AI assistants.",
  // Written Dec 8, 2026. If this is first merged on a later day, set
  // both dates to the day it goes live.
  published: "2026-12-08",
  updated: "2026-12-08",
};

export const GUIDES: Guide[] = [
  MISSED_CALL_GUIDE,
  FRONT_OFFICE_GUIDE,
  QUOTE_FOLLOW_UP_GUIDE,
  CASL_GUIDE,
  GOOGLE_REVIEWS_GUIDE,
  AFTER_HOURS_GUIDE,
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
