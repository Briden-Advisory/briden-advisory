import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TradePage from "@/components/TradePage";
import { TIERS } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "AI Front Office for GTA Plumbers",
  description:
    "For plumbers across the GTA: your own AI assistant for the inbox, quotes, bookings and follow-ups, set up in your accounts. Fixed prices from C$1,000.",
  path: "/trades/plumbing",
});

export default function PlumbingPage() {
  return (
    // TODO(Bertram copy): phone reference, replacement copy pending Bertram draft + Chris approval.
    // Trade-page intro: the title ("Your phones, ...") and the intro
    // paragraph ("the systems that answer those calls") are about answering
    // the phone. The "Urgent calls during a job." and "After-hours calls." problem cards below are about calls too.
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
      tiers={TIERS.map((tier) => ({
        name: tier.name,
        text: `${tier.price}, fixed. ${tier.descriptor}`,
        href: tier.href,
      }))}
      contactHref="/contact?offer=fix-a-leak"
    />
  );
}
