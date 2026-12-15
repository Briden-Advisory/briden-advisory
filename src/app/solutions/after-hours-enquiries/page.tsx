import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import SolutionPage from "@/components/SolutionPage";
import { FIX_A_LEAK, DIGITAL_ARM } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "AI Receptionist and After-Hours Replies for GTA Small Businesses",
  description: "An AI assistant that answers evening and weekend enquiries for GTA small businesses, books appointments and flags what needs you. Fixed prices from C$999.",
  path: "/solutions/after-hours-enquiries"
});

export default function AfterHoursEnquiriesPage() {
  return (
    <SolutionPage
      path="/solutions/after-hours-enquiries"
      eyebrow="GTA · After-hours enquiries"
      title="An AI receptionist for the enquiries that arrive after you have gone home."
      intro="Customers do their research at night. The quote request sent at 9 PM does not want to wait until morning, and the business that answers it first often starts the next day ahead. For small businesses in Vaughan and across the GTA, an AI assistant can cover the written front office after hours: it replies in your voice, books real appointments and leaves you a short list of what needs you personally."
      problemsHeading="What happens to enquiries after hours"
      problems={[
        {
          title: "The web form waits until morning.",
          desc: "A message that arrives in the evening sits in the inbox overnight, and by the time you reply, the customer may have booked someone else."
        },
        {
          title: "Weekend messages pile up.",
          desc: "Monday starts with a backlog of enquiries, some already cold, and you spend the morning catching up instead of working."
        },
        {
          title: "A message is not a booking.",
          desc: "Taking a message keeps the enquiry alive until morning, but the customer still has no answer to their question and no time booked."
        },
        {
          title: "You answer from the dinner table.",
          desc: "Replying from your phone at night keeps the work, but it never lets you switch off."
        }
      ]}
      fixHeading="What the fix looks like"
      fixIntro="An assistant set up in your own accounts, trained on your business and working inside rules you set."
      fixPoints={[
        "Enquiries by email, web form and messages get a first reply quickly, in wording you have approved.",
        "Everyday questions, such as service area, hours and what you do and do not handle, get consistent answers.",
        "Appointments are booked straight into your calendar, so the customer leaves with a time, not a promise of a callback.",
        "Anything urgent or outside its rules is passed to you, the way you decide it should reach you.",
        "With The Digital Arm, you start the day with a short morning briefing: what came in, what needs you, what is booked."
      ]}
      fitHeading="Which package fits"
      fits={[
        { tier: FIX_A_LEAK, why: "The starting point for after-hours cover: inbox triage, draft replies in your voice, fast answers to everyday enquiries and appointments booked into your calendar." },
        { tier: DIGITAL_ARM, why: "Adds customer conversations on WhatsApp within your guardrails, booking confirmations and reminders, and the morning briefing." },
      ]}
      fitNotes={[
        "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It is scoped to your call volume and how you want calls handled, and priced in writing before any work starts."
      ]}
      faqs={[
        {
          q: "Can it answer my phone?",
          a: "The core builds cover your written front office: email, messages, quotes, bookings and follow-ups. If you want calls answered too, an AI voice assistant is available as an add-on. It takes the details and books the job into your calendar, and it is scoped and priced with you, in writing, before any work starts."
        },
        {
          q: "Will customers know they are talking to an assistant?",
          a: "We recommend that it says so up front. The wording is yours to approve, along with everything else it is allowed to send."
        },
        {
          q: "What happens with an urgent job at night?",
          a: "You decide what counts as urgent and how it reaches you. The assistant follows those rules and passes anything outside them to a person."
        },
        {
          q: "How is this different from an answering service?",
          a: "An answering service takes messages. Your assistant is trained on your business, books into your calendar and lives in your own accounts, at a fixed build price."
        },
        {
          q: "What if it gets something wrong?",
          a: "It works inside guardrails you set. It drafts; you approve anything above your limits. Nothing reaches a customer that you have not cleared, until you decide otherwise."
        }
      ]}
      related={[
        {
          label: "Enquiries that arrive after hours",
          href: "/guides/after-hours-call-coverage",
          desc: "A checklist of the after-hours options and the questions to ask of each."
        },
        {
          label: "The enquiry you answered too late",
          href: "/guides/missed-call-checklist",
          desc: "See where written enquiries wait for an answer."
        },
        {
          label: "See the Fix a Leak demo",
          href: "/services/fix-a-leak#demo",
          desc: "Click through one late-night enquiry, from inbox to booked job."
        },
        {
          label: "Take the two minute quiz",
          href: "/quiz",
          desc: "Find out where your front office is slipping."
        }
      ]}
      contactHref="/contact?offer=fix-a-leak"
      bannerTitle="Want your evening enquiries answered?"
      bannerTier={FIX_A_LEAK}
    />
  );
}
