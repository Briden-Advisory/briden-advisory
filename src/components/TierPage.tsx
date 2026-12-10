// Shared layout for the three tier pages (/services/fix-a-leak,
// /services/digital-arm, /services/one-front-door): tier name with the
// tier's scripted demo front and centre, then the fixed price and its
// "Book a conversation" button, the full tier copy, upgrade path, care plan, a closing free assessment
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

      {/* Hero: the tier name, then this tier's scripted demo front and
          centre. Pricing, the description and the rest follow below. */}
      <section className="border-b border-line bg-mist">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-14 sm:pb-16">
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
          <div id="demo" className="mt-10 scroll-mt-24">
            {/* The pricing button right below serves as this demo's call to
                action, so the demo carries no button of its own here. */}
            <DemoSection demo={DEMOS[tier.key]} showButton={false} />
          </div>
        </div>
      </section>

      {/* Pricing, with the hero button the demo had displaced restored */}
      <section id="pricing" className="border-b border-line scroll-mt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <TierPriceNote tier={tier} />
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <TierBookLink tier={tier} tone="dark" className="px-6" />
          </div>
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
