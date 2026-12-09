// The published guides. Titles and descriptions are the approved page
// metadata; the guide pages, the /guides hub, the footer and the contact
// form's thank-you message all read from this list.

export type Guide = {
  href: string;
  title: string;
  description: string;
};

export const MISSED_CALL_GUIDE: Guide = {
  href: "/guides/missed-call-checklist",
  title: "Missed-call checklist for small business owners",
  description:
    "Where do the calls go? A short checklist for trades, home services and other appointment-based businesses to see where calls and follow-up are slipping.",
};

export const FRONT_OFFICE_GUIDE: Guide = {
  href: "/guides/front-office-checklist",
  title: "Front office checklist for owner-operators",
  description:
    "Could a front office run while you work? A short checklist for owner-operators of appointment-based businesses: calls, bookings, enquiries, invoicing and ownership.",
};

export const QUOTE_FOLLOW_UP_GUIDE: Guide = {
  href: "/guides/quote-follow-up-checklist",
  title: "Quote follow-up checklist for small business owners",
  description:
    "Most quotes do not get a no. They get silence. A short checklist for small businesses to see whether quotes and follow-up are slipping.",
};

export const CASL_GUIDE: Guide = {
  href: "/guides/texting-customers-casl",
  title: "Texting customers in Canada: CASL basics",
  description:
    "A plain-language checklist for small businesses that text or email customers in Canada: consent, identification and unsubscribe, from official sources.",
};

export const GUIDES: Guide[] = [MISSED_CALL_GUIDE, FRONT_OFFICE_GUIDE, QUOTE_FOLLOW_UP_GUIDE, CASL_GUIDE];
