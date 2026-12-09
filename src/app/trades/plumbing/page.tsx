import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TradePage from "@/components/TradePage";

export const metadata: Metadata = pageMetadata({
  title: "AI Front Office for GTA Plumbers",
  description:
    "For plumbers across the GTA: calls answered while you are under a sink, quotes followed up and review requests sent. Published prices from C$500.",
  path: "/trades/plumbing",
});

export default function PlumbingPage() {
  return (
    <TradePage
      eyebrow="Trades · Plumbing"
      title="Your phones, quotes and follow-up, handled, for plumbers in the GTA."
      intro="You are under a sink or in a crawl space when the phone rings, and the call goes to voicemail. A homeowner with water on the floor will not wait for a callback; they call the next plumber on the list. I am Chris Briden, based in Vaughan, and I set up the systems that answer those calls, chase the quotes and send the invoices, so you are not doing it on Sunday night."
      problemsHeading="Where plumbing work slips"
      problems={[
        {
          title: "Urgent calls during a job.",
          desc: "Leaks and backups do not wait for a good moment, and you cannot answer with your hands full.",
        },
        {
          title: "After-hours calls.",
          desc: "Evenings and weekends are when homeowners notice the problem and finally have time to call.",
        },
        {
          title: "Renovation and replacement quotes go quiet.",
          desc: "A water heater or bathroom quote goes out and nobody follows up.",
        },
        {
          title: "Invoices and paperwork pile up.",
          desc: "The invoice waits until the evening, and so does the review request.",
        },
      ]}
      tiers={[
        {
          name: "Fix a Leak",
          text: "Start with a C$500 diagnostic. We audit your phones, inbox, and follow-up, and hand you a written fix list. Single-system sprints, like missed-call text-back, start at C$750.",
          href: "/services/fix-a-leak",
        },
        {
          name: "The Digital Arm",
          text: "Your CRM, booking, follow-up automations, and review engine, built with you and managed by us. C$1,500 to build, then C$650 a month. Month to month. Commit for 12 months and the monthly fee is C$585.",
          href: "/services/digital-arm",
        },
        {
          name: "One Front Door",
          text: "Everything in The Digital Arm, plus an AI voice assistant that answers your phone around the clock, books the job into your calendar and transfers urgent calls to you. C$3,500 to build, then C$1,200 a month.",
          href: "/services/one-front-door",
        },
      ]}
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
