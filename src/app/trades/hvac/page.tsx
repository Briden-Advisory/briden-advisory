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
    // TODO(Bertram copy): phone reference, replacement copy pending Bertram draft + Chris approval.
    // Trade-page intro: the title ("Your phones, ...") and the intro
    // paragraph ("the systems that answer those calls") are about answering
    // the phone. The "No heat, no cooling, no answer." problem card below are about calls too.
    <TradePage
      eyebrow="Trades · HVAC"
      title="Your phones, quotes and follow-up, handled, for HVAC companies in the GTA."
      intro="When the first cold snap hits or a heat wave settles over the city, the phone rings while your techs are already out on calls. Every call that goes to voicemail is a homeowner who may call the next company on the list. I am Chris Briden, based in Vaughan, and I set up the systems that answer those calls, chase the quotes and send the reminders, so the busy season does not cost you the work it brings."
      problemsHeading="Where HVAC work slips"
      problems={[
        {
          title: "No heat, no cooling, no answer.",
          desc: "Breakdown calls come in evenings and weekends, when homeowners are home and something has stopped working. A missed call there is usually a lost job.",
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
