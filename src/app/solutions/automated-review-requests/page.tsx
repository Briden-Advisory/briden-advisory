import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionPage from "@/components/SolutionPage";
import { DIGITAL_ARM } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "Automated Google Review Requests for Local Businesses",
  description: "Ask every customer for a Google review after the job, in wording you approve, with no rewards and no filtering. For small businesses in Vaughan and the GTA.",
  path: "/solutions/automated-review-requests"
});

export default function AutomatedReviewRequestsPage() {
  return (
    <SolutionPage
      path="/solutions/automated-review-requests"
      eyebrow="Local businesses · Review requests"
      title="Automated review requests that follow Google’s rules."
      intro="Reviews help a local business get chosen, and asking for them is allowed. The trouble is remembering to ask, every time, after every job. For small businesses in Vaughan and across the GTA, an AI assistant can send each customer the same polite request with your review link once the work is done, so asking stops depending on whoever finished the job."
      problemsHeading="Why reviews do not get asked for"
      problems={[
        {
          title: "The job ends and the moment passes.",
          desc: "The tech finishes, drives to the next call, and the review request never happens. A week later the customer has moved on."
        },
        {
          title: "Asking feels awkward in person.",
          desc: "Many owners and staff would rather not ask face to face, so most happy customers are never asked at all."
        },
        {
          title: "Asking the wrong way carries risk.",
          desc: "Google removes reviews that break its policies and can restrict the Business Profile behind them. Rewards for reviews and asking only happy customers are the common mistakes."
        },
        {
          title: "No one tracks who was asked.",
          desc: "Without a record, some customers get asked twice and most get asked never."
        }
      ]}
      fixHeading="What the fix looks like"
      fixIntro="A consistent, rule-following ask, sent by your assistant after every completed job."
      fixPoints={[
        "Every customer gets the same polite request with your review link after a finished job.",
        "The wording is yours, approved before anything goes out.",
        "No rewards, discounts or draws in exchange for reviews, and no filtering out of customers who might be unhappy.",
        "Consent records, sender identification and unsubscribe handling set up as part of the build, in line with CASL.",
        "Along with review requests, The Digital Arm handles quotes, bookings and follow-ups."
      ]}
      fitHeading="Which package fits"
      fits={[
        { tier: DIGITAL_ARM, why: "Review requests sent after completed jobs are part of The Digital Arm, alongside quotes drafted from your price book, follow-up on quiet quotes, end-to-end scheduling and a morning briefing." },
      ]}
      fitNotes={[
        "Google updates its review policies from time to time. Our guide to asking for Google reviews links the official pages, so you can check the current rules yourself."
      ]}
      faqs={[
        {
          q: "Is it allowed to ask customers for Google reviews?",
          a: "Yes. Google allows businesses to ask for reviews. What it does not allow includes offering incentives for reviews and selectively asking only customers you expect to be happy. Our guide links Google’s own policy pages."
        },
        {
          q: "Can it ask only my happy customers?",
          a: "No, and it should not. Filtering who gets asked is known as review gating and goes against Google’s policies. Your assistant sends every customer the same ask."
        },
        {
          q: "Can I offer a discount for a review?",
          a: "Not under Google’s policies. Rewards for reviews are a common reason reviews get removed. The request your assistant sends offers no rewards."
        },
        {
          q: "How does the request reach the customer?",
          a: "Through the channels your assistant already handles for you, such as email, and WhatsApp with The Digital Arm, in wording you have approved."
        },
        {
          q: "What does it cost?",
          a: "Review requests are included in The Digital Arm, C$1,999, fixed. The optional care plan is C$149 a month after your first month."
        }
      ]}
      related={[
        {
          label: "Asking for Google reviews",
          href: "/guides/asking-for-google-reviews",
          desc: "Google’s review rules in plain language, with the official pages linked."
        },
        {
          label: "Texting customers: CASL basics",
          href: "/guides/texting-customers-casl",
          desc: "Consent, identification and unsubscribe, from official sources."
        },
        {
          label: "See a job end in a review",
          href: "/services/one-front-door#demo",
          desc: "Click through a whole job, from the first email to a review request."
        },
        {
          label: "Take the two minute quiz",
          href: "/quiz",
          desc: "Find out where your front office is slipping."
        }
      ]}
      contactHref="/contact?offer=digital-arm"
      bannerTitle="Want every finished job to ask for a review?"
      bannerTier={DIGITAL_ARM}
    />
  );
}
