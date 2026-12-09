import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TradePage from "@/components/TradePage";
import { TIERS } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "AI Front Office for GTA HVAC Companies",
  description:
    "For HVAC contractors across the GTA: your own AI assistant for the inbox, quotes, bookings and follow-ups, set up in your accounts. Fixed prices from C$1,000.",
  path: "/trades/hvac",
});

export default function HvacPage() {
  return (
    <TradePage
      eyebrow="Trades · HVAC"
      title="Your inbox, quotes and follow-up, handled, for HVAC companies in the GTA."
      intro="In the trades, the job often goes to whoever answers first, and these days that answer is usually a message, not a phone call. The enquiry that gets a fast, professional reply wins the site visit; the one that waits until the end of the day usually does not get one."
      problemsHeading="Where HVAC work slips"
      problems={[
        {
          title: "No heat, no cooling, no reply.",
          desc: "Breakdown enquiries come in evenings and weekends, when homeowners are home and something has stopped working. An enquiry that waits until morning is usually a lost job.",
        },
        {
          title: "Replacement quotes go quiet.",
          desc: "A furnace or air conditioner replacement is a big decision. The quote goes out, the homeowner says they will think about it, and nobody follows up.",
        },
        {
          title: "Maintenance customers drift.",
          desc: "Customers who had a tune-up last year will book again if someone reminds them before the season starts.",
        },
        {
          title: "Reviews never get asked for.",
          desc: "The tech finishes the job, drives to the next one, and the review request never happens.",
        },
      ]}
      tiers={TIERS.map((tier) => ({
        name: tier.name,
        text: `${tier.price}, fixed. ${tier.descriptor}`,
        href: tier.href,
      }))}
      contactHref="/contact?offer=one-front-door"
    />
  );
}
