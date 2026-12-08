import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "One Front Door: bigger projects with one accountable person",
  description:
    "One Front Door: bigger projects scoped and managed through one accountable person, covering AI, go-to-market, sales, technology procurement and strategy.",
  path: "/services/one-front-door",
});

const WORKSTREAMS = [
  {
    id: "ai",
    title: "AI for operations and growth",
    desc: "Finding the few places where AI actually saves time or makes money across the whole business, then setting it up properly: automated booking and follow-up, lead generation support, AI-assisted quoting, proposals, inbox and admin, and RFP support if you sell to government. I run my own operation on this tooling every day, so the recommendations are tested, not theoretical.",
  },
  {
    id: "go-to-market",
    title: "Go-to-market and lead generation",
    desc: "When referrals stop being enough, a bigger project builds the next engine: a clear offer, a visible presence in the markets worth your time, partner and referral relationships set up deliberately, and a pipeline you can plan around. If your customers include government, it also covers how public sector procurement works and how RFPs are evaluated and won.",
  },
  {
    id: "sales",
    title: "Sales",
    desc: "If every deal depends on the owner, the business has a ceiling. A sales workstream documents the process from first enquiry to closed deal, builds quoting and follow-up routines that stop good enquiries going cold, and covers hiring and coaching a first salesperson or a small team, with simple forecast habits so you know what is actually closing.",
  },
  {
    id: "procurement-detail",
    title: "Technology procurement and advisory",
    desc: "Every business buys technology: cloud services, software subscriptions, hardware, managed services. The people selling it negotiate deals like yours every week; most buyers do it once every few years. I sat on the selling side of these deals for more than twenty years, with vendors such as AWS, Microsoft, Google, Cisco and Dell. Now I sit on your side of the table: reviewing and negotiating contracts and renewals, and advising on technology and partner selection for a transformation or a new product launch.",
  },
  {
    id: "strategy",
    title: "Business strategy",
    desc: "Growth decisions made with evidence: which market, which customers, which hires, in what order. A strategy workstream covers growth planning, entering a new market or service area without spreading the business thin, the order to build your team in, and an honest outside read on the plan you already have, before you spend money on it.",
  },
];

export default function OneFrontDoorPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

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
                Services · Tier 3 of 3: bigger projects
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
                One Front Door
              </h1>
            </div>
          </div>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">
            Some jobs are bigger than one fix: a new system across the whole
            business, a market you want to enter properly, a contract
            renewal that sets your costs for the next three years. For
            those, you do not need a row of vendors to manage. You need one
            front door.
          </p>
          <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
            I scope the whole project, choose the third-party specialists
            from my partner network, manage them day to day, and handle the
            vendor side, including software purchasing, licences and
            contract negotiation. They do their parts; I answer for the
            whole. You explain it once, to one person, and you call that
            same person when anything needs attention.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href="/contact?offer=one-front-door"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* What a bigger project can cover */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          What a bigger project can cover
        </h2>
        <p className="text-ink-soft leading-relaxed mt-3 max-w-3xl">
          These are the kinds of work a larger project can include. I lead
          each one. Where the project needs hands I do not keep in-house,
          I bring in specialists from my network and manage them as part
          of the same job, so the work below is one project with one
          person accountable, not five separate hires.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 mt-8">
          {WORKSTREAMS.map((stream) => (
            <div
              key={stream.id}
              id={stream.id}
              className="bg-paper border border-line rounded-lg p-6 scroll-mt-24"
            >
              <h3 className="font-display text-xl font-bold text-navy-ink">{stream.title}</h3>
              <p className="text-ink-soft leading-relaxed mt-2.5">{stream.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h3 className="font-display text-2xl font-bold text-navy-ink">
              Book a conversation about your project
            </h3>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Describe the project in a few lines. I will reply with an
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

      <Footer />
    </div>
  );
}
