import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AssessmentButton, QuizButton } from "@/components/AssessmentCta";
import { CALCULATORS } from "@/lib/costCalculators";

export const metadata: Metadata = pageMetadata({
  title: "Cost calculators: what manual work costs your business",
  description:
    "Free calculators for small businesses: what missed calls, manual admin and slow quote replies cost you each month, worked out from your own numbers.",
  path: "/calculators",
});

export default function CalculatorsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <section className="border-b border-line">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              Cost calculators
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
              What is doing it by hand costing you?
            </h1>
            <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
              Each calculator takes about a minute and uses only your own numbers. You see the math on the
              result, and nothing you type is saved or sent.
            </p>
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <ul className="grid md:grid-cols-3 gap-6">
            {CALCULATORS.map((calc) => (
              <li key={calc.href} className="border border-line rounded-lg p-6 flex flex-col">
                <h2 className="font-display text-xl font-bold text-navy-ink">
                  <Link href={calc.href} className="hover:underline">
                    {calc.name}
                  </Link>
                </h2>
                <p className="text-ink-soft leading-relaxed mt-3 flex-1">{calc.description}</p>
                <Link
                  href={calc.href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-navy-deep mt-5 hover:underline"
                >
                  Work out my number
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-ink-soft leading-relaxed mt-8">
            Want the reading behind the numbers? See the{" "}
            <Link href="/guides" className="font-semibold text-navy-deep border-b border-navy/40 hover:border-navy">
              free guides and checklists
            </Link>
            .
          </p>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
          <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-ink">Got a number that stings?</h2>
              <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
                Book a free 30 minute assessment. You get a written recommendation naming the right starting
                tier, or an honest &ldquo;not yet.&rdquo;
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <AssessmentButton />
              <QuizButton />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
