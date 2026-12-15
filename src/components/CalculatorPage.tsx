// Shared layout for the cost calculator pages, matching the /quiz page:
// a short header, the calculator, then links to the other calculators,
// the related guide and the two minute quiz.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CostCalculator from "@/components/CostCalculator";
import { QuizButton } from "@/components/AssessmentCta";
import { CALCULATORS, type Calculator } from "@/lib/costCalculators";

export default function CalculatorPage({ calculator }: { calculator: Calculator }) {
  const others = CALCULATORS.filter((c) => c.key !== calculator.key);
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <section className="border-b border-line">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              {calculator.eyebrow}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
              {calculator.heading}
            </h1>
            <p className="text-lg text-ink-soft leading-relaxed mt-4">{calculator.intro}</p>
          </div>
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <CostCalculator calculator={calculator.key} />
        </section>

        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
          <div className="border-t border-line pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-ink">Run another number</h2>
            <ul className="mt-4 space-y-2 leading-relaxed">
              {others.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={calculator.guideHref}
                  className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
                >
                  Guide: {calculator.guideLabel}
                </Link>
              </li>
              <li>
                <Link
                  href="/calculators"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep hover:underline mt-2"
                >
                  All calculators
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
          </div>
          <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-ink">Not sure where the leak is?</h2>
              <p className="text-ink-soft leading-relaxed mt-2 max-w-md">
                Six taps, about two minutes. See where your front office leaks: slow replies, missed calls,
                quiet quotes, admin hours and missing reviews.
              </p>
            </div>
            <QuizButton className="shrink-0" />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
