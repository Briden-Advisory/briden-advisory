import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing, { AddOns, HowItWorksSteps, UpgradeAndCare } from "@/components/TierPricing";
import { OFFER, PRICING_NOTE } from "@/lib/tiers";
import TierChooser from "@/components/TierChooser";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "AI Assistant Setup and Prices for GTA Small Businesses",
  description:
    "Your own AI assistant, set up and trained for your business, in your accounts. Fixed published prices: Fix a Leak C$1,000, The Digital Arm C$2,000, One Front Door C$3,300.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Header: offer paragraph */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            {OFFER.lead}
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            {OFFER.rest}
          </p>
          <TierChooser className="mt-8" />
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <p className="text-sm text-ink-soft">Not sure which fits? Describe the situation in a few lines.</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 sm:pt-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">How it works</h2>
        <HowItWorksSteps className="mt-8" />
      </section>

      {/* Pricing transparency note, then the three tiers */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 scroll-mt-20">
        <h2 className="font-display text-3xl font-bold text-navy-ink">Prices</h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">{PRICING_NOTE}</p>
        <div className="mt-8">
          <TierPricing level={3} anchors topBullets={3} />
        </div>
      </section>

      {/* Upgrade path and care plan */}
      <section id="upgrades" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20">
        <UpgradeAndCare />
      </section>

      {/* Add-ons: short list, priced in the proposal from the build rate */}
      <section id="add-ons" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20">
        <AddOns className="max-w-3xl" />
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy-ink">
              Not sure which shape fits?
            </h3>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Describe the situation in a few lines. I will reply with an
              honest read on whether I can help, and how.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition shrink-0"
          >
            Book a conversation
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
