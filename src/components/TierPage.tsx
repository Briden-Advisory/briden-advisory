// Shared layout for the three tier pages (/services/fix-a-leak,
// /services/digital-arm, /services/one-front-door): hero with fixed price,
// the full tier copy, upgrade path, care plan, a closing free assessment
// banner and the page's single "Book a conversation" button.
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AssessmentBanner } from "@/components/AssessmentCta";
import { TierBookLink, TierBullets, ThirtyDayPromise, TierPriceNote, UpgradeAndCare } from "@/components/TierPricing";
import DemoSection from "@/components/DemoSection";
import { DEMOS } from "@/lib/demos";
import { CASL_LINE, TIERS, type Tier } from "@/lib/tiers";

export default function TierPage({
  tier,
  showCasl = false,
  legacyAnchors = [],
}: {
  tier: Tier;
  showCasl?: boolean;
  // Anchors from earlier versions of the page, kept so old links still land.
  legacyAnchors?: string[];
}) {
  const position = TIERS.findIndex((t) => t.key === tier.key) + 1;
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-center gap-5">
            <Image src={tier.icon} alt={tier.name} width={72} height={72} className="rounded-md shrink-0" />
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
                Services · Tier {position} of {TIERS.length}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
                {tier.name}
              </h1>
            </div>
          </div>
          <TierPriceNote tier={tier} className="mt-8" />
        </div>
      </section>

      {/* This tier's scripted demo. Its "Book a conversation" button is the
          one that used to sit in the hero, so the page keeps two buttons
          (this one and the page close) as Chris's cap allows. */}
      <section className="bg-mist border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <DemoSection demo={DEMOS[tier.key]} contactHref={`/contact?offer=${tier.key}`} />
        </div>
      </section>

      {/* What's included */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div id="included" className="relative bg-navy-deep text-white rounded-lg p-6 sm:p-10 scroll-mt-24">
          {legacyAnchors.map((id) => (
            <span key={id} id={id} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
          ))}
          <h2 className="font-display text-2xl sm:text-3xl font-bold">What you get</h2>
          {tier.intro && <p className="text-white/80 leading-relaxed mt-4 max-w-3xl text-lg">{tier.intro}</p>}
          <TierBullets tier={tier} className="mt-6 max-w-3xl" />
          {showCasl && (
            <p className="text-white/85 font-semibold leading-relaxed border-t border-white/15 mt-8 pt-6 max-w-3xl">
              {CASL_LINE}
            </p>
          )}
        </div>
      </section>

      {/* Upgrade path and care plan */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <ThirtyDayPromise className="mb-6" />
        <UpgradeAndCare />
      </section>

      {/* Closing free assessment banner, then the page's single
          "Book a conversation" button */}
      <AssessmentBanner tier={tier} />

      </main>
      <Footer />
    </div>
  );
}
