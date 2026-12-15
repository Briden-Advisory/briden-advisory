import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionPage from "@/components/SolutionPage";
import { DIGITAL_ARM, ONE_FRONT_DOOR } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "Quote Follow-Up Automation for GTA Contractors",
  description: "Most quotes do not get a no. They get silence. An AI assistant for GTA contractors that drafts quotes from your price book and follows up on quiet ones. C$1,999, fixed.",
  path: "/solutions/quote-follow-up"
});

export default function QuoteFollowUpPage() {
  return (
    <SolutionPage
      path="/solutions/quote-follow-up"
      eyebrow="GTA contractors · Quote follow-up"
      title="Quote follow-up for contractors, handled while you are on the job."
      intro="Most quotes do not get a no. They get silence. The homeowner says they will think about it, the week fills up, and nobody follows up. For contractors and trades across Vaughan and the GTA, an AI assistant can draft quotes from your own price book and keep following up, politely, until there is an answer."
      problemsHeading="Where quotes slip"
      problems={[
        {
          title: "Quotes go out after dinner.",
          desc: "You measure up during the day and write the quote at night. A quote that arrives the next day competes with ones that arrived the same afternoon."
        },
        {
          title: "Silence gets treated as a no.",
          desc: "A customer who has not replied is often still deciding. Without a follow-up, the job goes to whoever stays in touch."
        },
        {
          title: "Follow-up depends on memory.",
          desc: "Nobody has time to track which quotes went out when, and who needs a nudge this week."
        },
        {
          title: "Pricing drifts between quotes.",
          desc: "When quotes are written in a rush, markup and margins vary from one job to the next."
        }
      ]}
      fixHeading="What the fix looks like"
      fixIntro="An assistant that works from your numbers and your rules, and asks you before anything goes out that is above your limits."
      fixPoints={[
        "Quotes drafted from your own price book, margins and markup rules, ready for your approval.",
        "Automatic follow-up on quotes that have gone quiet, on a schedule and in wording you set.",
        "Replies from customers picked up and answered, or passed to you when they need your judgment.",
        "Accepted quotes turned into booked appointments, with confirmations and reminders.",
        "A short morning briefing: what came in, what needs you, what is booked."
      ]}
      fitHeading="Which package fits"
      fits={[
        { tier: DIGITAL_ARM, why: "Built for this: quotes drafted from your price book, automatic follow-up on quiet quotes, end-to-end scheduling and review requests after completed jobs." },
        { tier: ONE_FRONT_DOOR, why: "Adds polite, persistent follow-up on overdue invoices, supplier and vendor email, and a simple view of every live enquiry, quote and job." },
      ]}
      fitNotes={[
        "Built for Canadian rules: consent records, sender identification and unsubscribe handling are set up as part of the build, in line with CASL."
      ]}
      faqs={[
        {
          q: "Will it send quotes without me seeing them?",
          a: "Only if you decide it should. It drafts; you approve anything above the limits you set, such as job size or discount."
        },
        {
          q: "How often does it follow up?",
          a: "As often as you want, and no more. The schedule and the wording are set with you during the build, and it stops when the customer answers."
        },
        {
          q: "Does it work with the tools I already use?",
          a: "Your assistant is connected to your email, your calendar and the systems you already use. If a tool needs extra connection work, that is scoped and priced in your proposal before any work starts."
        },
        {
          q: "Is this only for HVAC and plumbing?",
          a: "No. It suits any trade or home service business that wins work on quotes, including electricians, renovators and landscapers. There are trade pages for HVAC companies and plumbers if you want a closer fit."
        },
        {
          q: "How long does it take to set up?",
          a: "Every build is complete within one month of kickoff, with most of the value live in the first two weeks."
        }
      ]}
      related={[
        {
          label: "Quote follow-up checklist",
          href: "/guides/quote-follow-up-checklist",
          desc: "See whether quotes and follow-up are slipping in your business."
        },
        {
          label: "See The Digital Arm demo",
          href: "/services/digital-arm#demo",
          desc: "Click through a job carried from the quote through the visit to the invoice."
        },
        {
          label: "For HVAC companies",
          href: "/trades/hvac",
          desc: "Breakdown enquiries, replacement quotes and maintenance reminders."
        },
        {
          label: "For plumbers",
          href: "/trades/plumbing",
          desc: "Fast replies and follow-up for plumbing businesses in the GTA."
        }
      ]}
      contactHref="/contact?offer=digital-arm"
      bannerTitle="Want every quote followed up?"
      bannerTier={DIGITAL_ARM}
    />
  );
}
