// Shared layout for the three tier pages (/services/fix-a-leak,
// /services/digital-arm, /services/one-front-door): hero with fixed price,
// the full tier copy, upgrade path, care plan and a closing CTA.
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { TierBookLink, TierBullets, TierPriceNote, UpgradeAndCare } from "@/components/TierPricing";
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
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <TierBookLink tier={tier} tone="dark" className="px-6" />
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div id="included" className="relative bg-navy-ink text-white rounded-lg p-6 sm:p-10 scroll-mt-24">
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
          <TierBookLink tier={tier} className="mt-8 px-6" />
        </div>
      </section>

      {/* Upgrade path and care plan */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <UpgradeAndCare />
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              Not sure {tier.name} is the right start?
            </h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              The assessment is free. Describe the situation in a few lines,
              and I will reply with an honest read on whether I can help, and how.
            </p>
            <Link
              href="/services#pricing"
              className="inline-flex items-center text-sm font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition mt-3"
            >
              Compare all three tiers
            </Link>
          </div>
          <TierBookLink tier={tier} tone="dark" className="px-6 shrink-0" />
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
