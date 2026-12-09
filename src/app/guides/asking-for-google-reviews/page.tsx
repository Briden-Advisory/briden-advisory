import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { GOOGLE_REVIEWS_GUIDE } from "@/lib/guides";
import GuideChecklist, { type ChecklistSection } from "@/components/GuideChecklist";

export const metadata: Metadata = pageMetadata({
  title: GOOGLE_REVIEWS_GUIDE.title,
  description: GOOGLE_REVIEWS_GUIDE.description,
  path: GOOGLE_REVIEWS_GUIDE.href,
});

const SECTIONS: ChecklistSection[] = [
  {
    heading: "Who you ask",
    items: [
      "Do you ask every customer who had a real job done, not only the ones you expect to be happy? Google does not allow businesses to selectively solicit positive reviews. (Google Maps content policy)",
      "Does every customer get the same review link, whatever they said in a quick satisfaction check? Sending the link only to customers who were pleased is selectively soliciting positive reviews. (Google Maps content policy)",
      "Do you leave employees, former employees, family and business partners out of it? Google treats reviews based on a conflict of interest, including employment and family relationships, as rating manipulation and removes them. (Google Maps content policy)",
    ],
  },
  {
    heading: "What you offer",
    items: [
      "Is the ask free of any reward? Payment, discounts, free goods or free services in exchange for a review are not allowed; Google calls this strictly prohibited. (Google Maps content policy; Google Business Profile Help)",
      "Does that include smaller rewards, such as money off the next visit? Discounts are named in the policy. (Google Maps content policy)",
      "Do you never offer anything to have a negative review changed or removed? (Google Maps content policy)",
    ],
  },
  {
    heading: "How you ask",
    items: [
      "Do you ask for an honest review, without asking for a star rating or for particular words? Google allows businesses to ask for reviews without incentives and without attempting to influence the rating or the contents of the review. (Google Maps content policy)",
      "Do you avoid asking customers to name a staff member, and avoid giving staff a target number of reviews to collect? Both are listed as rating manipulation. (Google Maps content policy)",
      "Is the ask easy to say no to? Google says businesses should not require or pressure customers to leave reviews while on the premises, so leave the link and let the customer decide when. (Google Maps content policy)",
    ],
  },
  {
    heading: "Making it easy",
    items: [
      "Do you have your review link or QR code? You can create both from your Business Profile on a computer: open Read reviews, then Get more reviews. (Google Business Profile Help)",
      "Does the link go out where the job ends: on the receipt or invoice, in a thank-you email, or at the end of a chat? These are the places Google suggests. (Google Business Profile Help)",
      "If the ask goes out by text or email and the message also promotes an offer, have you checked CASL? A message with a commercial purpose needs consent, identification and an unsubscribe option; see the CASL checklist on this site. (CRTC FAQ)",
    ],
  },
  {
    heading: "After the review",
    items: [
      "Do you reply to reviews, positive and negative, briefly and politely, without using the reply to offer deals or promotions? (Google Business Profile Help)",
      "When a negative review needs details, do you invite the customer to contact you privately, and never share their personal information in your reply? (Google Business Profile Help)",
      "If a review breaks Google's policies, do you report it through your Business Profile instead of arguing in public? (Google Business Profile Help)",
    ],
  },
];

export default function AskingForGoogleReviewsPage() {
  return (
    <GuideChecklist
      guide={GOOGLE_REVIEWS_GUIDE}
      eyebrow="Guide · The Digital Arm"
      title="Asking for Google reviews the right way: a checklist for small businesses"
      intro="Reviews help a small business get chosen, and asking for them is allowed. How you ask matters: Google removes reviews that break its policies and can restrict the Business Profile behind them. This checklist walks through Google's rules in plain language, with the official pages linked below. Google updates its policies from time to time, so check the source pages before you change how you ask."
      sections={SECTIONS}
      answersHeading="Why it matters, and where The Digital Arm fits"
      answers={[
        "If Google finds that a business has broken its fake engagement policy, it removes the reviews and may restrict the Business Profile: for a set period the profile may not be able to receive new reviews, its existing reviews may be unpublished, and it may show a warning that fake reviews were removed. (Google Business Profile Help)",
        "The Digital Arm includes a review engine. It can send every customer the same polite ask with your review link after a finished job, in wording you approve first, with no rewards and no filtering.",
        "The Digital Arm is your CRM, booking, follow-up automations, and review engine, built with you and managed by us: C$1,500 to build, then C$650 a month. Month to month. Commit for 12 months and the monthly fee is C$585.",
      ]}
      offerHref="/services/digital-arm"
      offerLabel="See how the Digital Arm works"
      contactHref="/contact?offer=digital-arm"
      sources={[
        {
          label: "Google Maps user-generated content policy: Prohibited and restricted content (fake engagement and rating manipulation)",
          href: "https://support.google.com/contributionpolicy/answer/7400114",
        },
        {
          label: "Google Business Profile Help, Tips to get more reviews",
          href: "https://support.google.com/business/answer/3474122",
        },
        {
          label: "Google Business Profile Help, Create a Google link or QR code to request reviews",
          href: "https://support.google.com/business/answer/16816815",
        },
        {
          label: "Google Business Profile Help, Business Profile restrictions for policy violations",
          href: "https://support.google.com/business/answer/14114287",
        },
        {
          label: "CRTC, Frequently Asked Questions about Canada's Anti-Spam Legislation",
          href: "https://crtc.gc.ca/eng/com500/faq500.htm",
        },
      ]}
    />
  );
}
