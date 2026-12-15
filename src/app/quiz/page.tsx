import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Quiz from "@/components/Quiz";
import Link from "next/link";
import { CALCULATORS } from "@/lib/costCalculators";

export const metadata: Metadata = pageMetadata({
  title: "Where is your front office leaking? A 2-minute quiz",
  description:
    "Six taps, about two minutes, no email needed to see your score. Find where your front office leaks: slow replies, missed calls, quiet quotes, admin hours and missing reviews.",
  path: "/quiz",
});

export default function QuizPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <section className="border-b border-line">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
              The Leak Score
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-3">
              Where is your front office leaking?
            </h1>
            <p className="text-lg text-ink-soft leading-relaxed mt-4">
              Six taps, about two minutes. You see your score straight away, and you do not need to give an email to
              get it.
            </p>
          </div>
        </section>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <Quiz />
        </section>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
          <div className="border-t border-line pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-ink">Want a dollar figure for one leak?</h2>
            <p className="text-ink-soft leading-relaxed mt-2">
              Each cost calculator takes about a minute and uses only your own numbers.
            </p>
            <ul className="mt-4 space-y-2 leading-relaxed">
              {CALCULATORS.map((calc) => (
                <li key={calc.href}>
                  <Link
                    href={calc.href}
                    className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
                  >
                    {calc.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
