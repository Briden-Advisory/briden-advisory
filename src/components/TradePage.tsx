// Shared layout for the trade pages (/trades/hvac, /trades/plumbing).
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { CASL_LINE } from "@/lib/tiers";
import { ArrowRight } from "lucide-react";

export type TradeProblem = { title: string; desc: string };
export type TradeTier = { name: string; text: string; href: string };

type TradePageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  problemsHeading: string;
  problems: TradeProblem[];
  tiers: TradeTier[];
  contactHref: string;
};

export default function TradePage({
  eyebrow,
  title,
  intro,
  problemsHeading,
  problems,
  tiers,
  contactHref,
}: TradePageProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      {/* Hero */}
      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            {eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            {title}
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-3xl">{intro}</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-8">
            <Link
              href={contactHref}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition"
            >
              Book a conversation
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services#pricing"
              className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-line text-navy-deep font-semibold hover:bg-mist transition"
            >
              See the prices
            </Link>
          </div>
        </div>
      </section>

      {/* Where the work slips */}
      <section className="bg-mist border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-display text-3xl font-bold text-navy-ink">{problemsHeading}</h2>
          <div className="grid sm:grid-cols-2 gap-6 mt-8">
            {problems.map((problem) => (
              <div key={problem.title} className="bg-paper border border-line rounded-lg p-6">
                <h3 className="text-lg font-bold text-navy-ink leading-snug">{problem.title}</h3>
                <p className="text-ink-soft leading-relaxed mt-2.5">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Three ways to work together */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl font-bold text-navy-ink">
          Three ways to work together
        </h2>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {tiers.map((tier) => (
            <div key={tier.name} className="bg-navy-deep text-white rounded-lg p-6 flex flex-col">
              <h3 className="font-display text-2xl font-bold">{tier.name}</h3>
              <p className="text-white/75 leading-relaxed mt-3 flex-1">{tier.text}</p>
              <Link
                href={tier.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-5 self-start"
              >
                More about {tier.name}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
        <p className="font-semibold text-navy-deep leading-relaxed mt-8 max-w-3xl">{CASL_LINE}</p>
        <p className="text-ink-soft leading-relaxed mt-4 max-w-3xl">
          The assistant says up front that it is an assistant, never quotes a
          price it was not given, and passes anything urgent straight to a
          person.
        </p>
      </section>

      {/* Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">Book a conversation</h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Tell me what is not working. Every enquiry gets a personal reply,
              and the first conversation is about your business, not a pitch.
            </p>
          </div>
          <Link
            href={contactHref}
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
