import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TradePage from "@/components/TradePage";

export const metadata: Metadata = pageMetadata({
  title: "AI Front Office for GTA HVAC Companies",
  description:
    "For HVAC contractors across the GTA: missed calls answered, quotes followed up and maintenance reminders sent, with published prices from C$500.",
  path: "/trades/hvac",
});

export default function HvacPage() {
  return (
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
      tiers={[
        {
          name: "Fix a Leak",
          text: "Start with a C$500 diagnostic. We audit your phones, inbox, and follow-up, and hand you a written fix list.",
          href: "/services/fix-a-leak",
        },
        {
          name: "The Digital Arm",
          text: "Your CRM, booking, follow-up automations, and review engine, built with you and managed by us. C$1,500 to build, then C$650 a month. Month to month. Commit for 12 months and the monthly fee is C$585.",
          href: "/services/digital-arm",
        },
        {
          name: "One Front Door",
          text: "Everything in The Digital Arm, plus an AI voice assistant that answers your phone around the clock and transfers urgent calls to you. C$3,500 to build, then C$1,200 a month.",
          href: "/services/one-front-door",
        },
      ]}
      contactHref="/contact?offer=one-front-door"
    />
  );
}
