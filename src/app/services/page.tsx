import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing, { AddOns, ThirtyDayPromise, UpgradePromise } from "@/components/TierPricing";
import { OFFER, PRICING_NOTE } from "@/lib/tiers";
import TierChooser from "@/components/TierChooser";
import { AssessmentBlock, TalkThroughClose } from "@/components/AssessmentCta";

export const metadata: Metadata = pageMetadata({
  title: "AI Assistant Setup and Prices for GTA Small Businesses",
  description:
    "Your own AI assistant, set up and trained for your business, in your accounts. Fixed published prices: Fix a Leak C$999, The Digital Arm C$1,999, One Front Door C$2,999.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Header: offer paragraph, then "Which one fits?" and the free
          assessment combined into one set of boxes (Chris, Dec 10 2026). */}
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
          <div className="mt-10 border-2 border-navy-deep rounded-lg bg-paper p-6 sm:p-8 lg:p-10">
            <TierChooser />
            <div className="border-t border-line mt-8 pt-8">
              <AssessmentBlock bare />
            </div>
          </div>
        </div>
      </section>

      {/* Pricing transparency note, then the three tiers. The "How it
          works" section that used to sit above this is gone (Chris,
          Dec 10 2026). */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16 scroll-mt-20">
        <h2 className="font-display text-3xl font-bold text-navy-ink">Prices</h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">{PRICING_NOTE}</p>
        <div className="mt-8">
          <TierPricing level={3} anchors topBullets={3} />
        </div>
      </section>

      {/* Add-ons, stretched to the full width of the tier boxes, with the
          optional care plan as the first, bolded item (Chris, Dec 10 2026). */}
      <section id="add-ons" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20">
        <AddOns carePlanFirst />
      </section>

      {/* Below the add-ons: the 30-day promise and the upgrade path side
          by side, in the same panel layout. */}
      <section id="upgrades" className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16 scroll-mt-20">
        <div className="grid md:grid-cols-2 gap-6">
          <ThirtyDayPromise />
          <UpgradePromise />
        </div>
      </section>

      {/* Page close: no assessment banner here; the "Rather talk it
          through first?" close stays (Chris, Dec 10 2026). */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <TalkThroughClose className="mt-0" />
      </section>

      </main>
      <Footer />
    </div>
  );
}
