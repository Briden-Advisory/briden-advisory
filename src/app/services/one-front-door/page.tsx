import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ALaCarte, OneFrontDoorDetails } from "@/components/TierPricing";
import { CASL_LINE, ONE_FRONT_DOOR } from "@/lib/tiers";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "One Front Door: your whole front door, handled",
  description:
    "One Front Door: The Digital Arm plus an AI voice assistant that answers around the clock and a monthly managed campaign. C$3,500 to build, then C$1,200 a month.",
  path: "/services/one-front-door",
});

// Anchors from the earlier version of this page, kept so old links still
// land on it.
const LEGACY_ANCHORS = ["ai", "go-to-market", "sales", "procurement-detail", "strategy"];

export default function OneFrontDoorPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-center gap-5">
            <Image
              src="/one-front-door-icon.webp"
              alt="One Front Door"
              width={72}
              height={72}
              className="rounded-md shrink-0"
            />
            <div>
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
                Services · Tier 3 of 3: your whole front door, handled
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
                {ONE_FRONT_DOOR.heading}
              </h1>
            </div>
          </div>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            {ONE_FRONT_DOOR.intro}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/contact?offer=one-front-door"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services/digital-arm"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
            >
              See what The Digital Arm includes
            </Link>
          </div>
        </div>
      </section>

      {/* What's included and price */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div id="included" className="relative bg-navy-ink text-white rounded-lg p-6 sm:p-8 lg:p-10 scroll-mt-24">
          {LEGACY_ANCHORS.map((id) => (
            <span key={id} id={id} className="absolute top-0 scroll-mt-24" aria-hidden="true" />
          ))}
          <OneFrontDoorDetails />
          <p className="text-white/85 font-semibold leading-relaxed border-t border-white/15 mt-8 pt-6 max-w-3xl">
            {CASL_LINE}
          </p>
        </div>

        <ALaCarte level={2} className="mt-6" />
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              Book a conversation about One Front Door
            </h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Describe the situation in a few lines. I will reply with an
              honest read on whether I can help, and how.
            </p>
          </div>
          <Link
            href="/contact?offer=one-front-door"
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
