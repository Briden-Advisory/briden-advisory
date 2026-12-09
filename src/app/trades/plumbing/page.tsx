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
    <TradePage
      eyebrow="Trades · Plumbing"
      title="Your inbox, quotes and follow-up, handled, for plumbers in the GTA."
      intro="In the trades, the job often goes to whoever answers first, and these days that answer is usually a message, not a phone call. The enquiry that gets a fast, professional reply wins the site visit; the one that waits until the end of the day usually does not get one."
      problemsHeading="Where plumbing work slips"
      problems={[
        {
          title: "Urgent enquiries during a job.",
          desc: "Leaks and backups do not wait for a good moment, and you cannot reply with your hands full.",
        },
        {
          title: "After-hours enquiries.",
          desc: "Evenings and weekends are when homeowners notice the problem and finally have time to write.",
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
