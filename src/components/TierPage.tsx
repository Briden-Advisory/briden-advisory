// Shared layout for the three tier pages (/services/fix-a-leak,
// /services/digital-arm, /services/one-front-door), restructured
// Dec 10 2026 (Chris): at the top, a combined navy box with the fixed
// price and "What you get" on the left and the tier's interactive demo
// on the right; then the 30-day promise, upgrade path and care plan;
// and a closing free assessment banner carrying both the assessment
// button and the two minute quiz button.
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AssessmentBanner } from "@/components/AssessmentCta";
import { TierBookLink, TierBullets, ThirtyDayPromise, UpgradeAndCare } from "@/components/TierPricing";
import DemoSection from "@/components/DemoSection";
import { DEMOS } from "@/lib/demos";
import { CASL_LINE, TIERS, type Tier, type TierKey } from "@/lib/tiers";

// Free tools linked from each tier page: a cost calculator and a guide
// that fit the jobs this tier does.
const TIER_TOOLS: Record<TierKey, { label: string; href: string }[]> = {
  "fix-a-leak": [
    { label: "Calculator: what missed calls cost you", href: "/calculators/missed-calls" },
    { label: "Guide: stop losing jobs to missed calls", href: "/guides/stop-losing-jobs-to-missed-calls" },
  ],
  "digital-arm": [
    { label: "Calculator: what slow quote and booking replies cost you", href: "/calculators/slow-replies" },
    { label: "Guide: what to automate first", href: "/guides/what-to-automate-first" },
  ],
  "one-front-door": [
    { label: "Calculator: what manual admin and follow-up cost you", href: "/calculators/admin-time" },
    { label: "Guide: what to automate first", href: "/guides/what-to-automate-first" },
  ],
};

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

      {/* Top: tier name, then the combined price and "What you get" navy
          box on the left with this tier's demo on the right. */}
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
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 mt-10 items-start">
            <div id="included" className="relative bg-navy-deep text-white rounded-lg p-6 sm:p-8 scroll-mt-24">
              {legacyAnchors.map((id) => (
                <span key={id} id={id} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
              ))}
              <span id="pricing" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Fixed price</p>
              <p className="font-display text-4xl font-bold mt-3">{tier.price}</p>
              <p className="text-lg text-white/85 mt-2">{tier.descriptor}</p>
              <div className="flex flex-col sm:flex-row gap-3 mt-6">
                <TierBookLink tier={tier} tone="dark" className="px-6" />
              </div>
              <Link
                href="/services#pricing"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-5"
              >
                Compare all three tiers
                <ArrowRight className="w-4 h-4" />
              </Link>
              <h2 className="font-display text-2xl sm:text-3xl font-bold border-t border-white/15 mt-8 pt-7">What you get</h2>
              {tier.intro && <p className="text-white/80 leading-relaxed mt-4 text-lg">{tier.intro}</p>}
              <TierBullets tier={tier} className="mt-6" />
              {showCasl && (
                <p className="text-white/85 font-semibold leading-relaxed border-t border-white/15 mt-8 pt-6">
                  {CASL_LINE}
                </p>
              )}
            </div>
            <div id="demo" className="scroll-mt-24">
              {/* The combined box on the left carries the booking button,
                  so the demo carries no button of its own here. */}
              <DemoSection demo={DEMOS[tier.key]} showButton={false} />
            </div>
          </div>
        </div>
      </section>

      {/* Upgrade path and care plan */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <ThirtyDayPromise className="mb-6" />
        <UpgradeAndCare />
        <div className="mt-8">
          <h2 className="font-display text-xl font-bold text-navy-ink">Run your own numbers</h2>
          <ul className="mt-3 flex flex-col sm:flex-row sm:flex-wrap gap-x-8 gap-y-2 leading-relaxed">
            {TIER_TOOLS[tier.key].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
                >
                  {item.label}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing free assessment banner, with both the assessment button
          and the two minute quiz button in the box */}
      <AssessmentBanner tier={tier} bothButtons />

      </main>
      <Footer />
    </div>
  );
}
