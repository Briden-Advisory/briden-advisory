import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Three ways to work together: Fix a Leak scoped jobs, the Digital Arm front office in your accounts, and One Front Door bigger projects, for GTA small businesses.",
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
            a front office that runs while you work, or a bigger project
            with one person accountable for the whole. All of it is for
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

      {/* The three tiers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Fix a Leak */}
          <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8 flex flex-col h-full">
            <Image
              src="/fix-a-leak-icon.webp"
              alt="Fix a Leak"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h2 className="font-display text-2xl font-bold mt-5">Fix a Leak</h2>
            <p className="text-white/75 leading-relaxed mt-3">
              A one-and-done job: one scoped fix for a problem that is
              already costing you work, or costing you evenings. There are
              eight common first jobs, from missed-call text-back to
              follow-up for quotes that went quiet, each at a fixed price
              agreed in writing before we start, with a finish line you can
              check. Start with the one that hurts most; when it proves
              itself, we talk about the next.
            </p>
            <Link
              href="/services/fix-a-leak"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-auto pt-6 self-start"
            >
              See the Fix a Leak jobs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* The Digital Arm */}
          <div
            id="digital-arm"
            className="bg-navy-deep text-white rounded-lg p-6 sm:p-8 flex flex-col h-full scroll-mt-24"
          >
            <Image
              src="/digital-arm-icon.webp"
              alt="The Digital Arm"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h2 className="font-display text-2xl font-bold mt-5">The Digital Arm</h2>
            <p className="text-white/75 leading-relaxed mt-3">
              All of it, working together: every Fix a Leak job combined
              into one front office. The calls answered, the bookings made,
              the quotes followed up and the invoices sent, while you do the
              work only you can do. We build it together, in your accounts,
              on tools you own, and I train you to run it yourself. If you
              would rather I run it for you, I can; that is an option, never
              a lock-in.
            </p>
            <Link
              href="/services/digital-arm"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-auto pt-6 self-start"
            >
              See how the Digital Arm works
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* One Front Door */}
          <div
            id="procurement"
            className="bg-navy-deep text-white rounded-lg p-6 sm:p-8 flex flex-col h-full scroll-mt-24"
          >
            <Image
              src="/one-front-door-icon.webp"
              alt="One Front Door"
              width={72}
              height={72}
              className="rounded-md"
            />
            <h2 className="font-display text-2xl font-bold mt-5">One Front Door</h2>
            <p className="text-white/75 leading-relaxed mt-3">
              A deeper project, a new system across the whole business, work
              that needs developers or other specialists I do not keep
              in-house. I scope the whole project, choose the third-party
              companies from my partner network, manage them day to day, and
              handle the vendor side, including software purchasing and
              licences. They do their parts; I answer for the whole. You
              explain it once, to one person, and you call that same person
              when anything needs attention.
            </p>
            <Link
              href="/services/one-front-door"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-auto pt-6 self-start"
            >
              Explore One Front Door
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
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
              There is no published price list, because no two businesses need the same thing. We talk first, and the proposal is built around what your business actually needs. Every engagement is then scoped and quoted as a fixed price in writing before work starts, so you always know what you are paying for.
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
