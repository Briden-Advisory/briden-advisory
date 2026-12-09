import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierPricing from "@/components/TierPricing";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Three ways to work together, with published prices: Fix a Leak, the Digital Arm front office, and One Front Door, your whole front door handled, for GTA small businesses.",
  path: "/services",
});

const TIERS = [
  { href: "/services/fix-a-leak", label: "Fix a Leak" },
  { href: "/services/digital-arm", label: "The Digital Arm" },
  { href: "/services/one-front-door", label: "One Front Door" },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      {/* Header */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Practical help for the problems that stall growing businesses.
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            Three ways to work together, sized to the job: one scoped fix,
            a front office that runs while you work, or your whole front
            door, handled. All of it is for
            trades, home services, small retail and other appointment-based
            businesses in the Greater Toronto Area, and every engagement is
            scoped around a result you can see.
          </p>
          <div className="flex flex-wrap gap-2 mt-8">
            {TIERS.map((tier) => (
              <Link
                key={tier.href}
                href={tier.href}
                className="px-4 py-2 rounded-full border border-line text-sm font-semibold text-navy-deep hover:bg-mist transition"
              >
                {tier.label}
              </Link>
            ))}
          </div>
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

      {/* The three tiers, with prices */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <TierPricing level={2} anchors />
      </section>

      {/* Straight answers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          Straight answers
        </h2>
        <div className="grid sm:grid-cols-2 gap-6 mt-8">
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">No surprises on price.</span>{" "}
              Prices are published on this page. We talk first, and before any work starts you get the scope and price in writing, so you always know what you are paying for.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">One job first.</span>{" "}
              We start with a single job with a finish line, prove it, and only then talk about more.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">Yours, in your accounts.</span>{" "}
              Systems are set up in your accounts with your data. If we ever stop working together, everything keeps running and stays with you.
            </p>
          </div>
          <div className="border border-line rounded-lg p-6">
            <p className="text-ink-soft leading-relaxed">
              <span className="font-semibold text-navy-deep">Honest fit.</span>{" "}
              Sometimes the right first fix is not AI at all. If a simple text-back or a settings change solves your problem, I will tell you that instead of selling you a build.
            </p>
          </div>
        </div>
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

      <Footer />
    </div>
  );
}
