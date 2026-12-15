import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GUIDES } from "@/lib/guides";
import { CALCULATORS } from "@/lib/costCalculators";
import { ArrowRight } from "lucide-react";
import { AssessmentButton } from "@/components/AssessmentCta";

export const metadata: Metadata = pageMetadata({
  title: "Guides: free checklists and calculators for trades",
  description:
    "Free guides, checklists and cost calculators for trades and appointment-based businesses: missed calls, what to automate first, using AI safely, quote follow-up, CASL and Google reviews.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            Guides
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4 max-w-3xl">
            Free guides, checklists and calculators
          </h1>
          <p className="text-lg text-ink-soft leading-relaxed mt-6 max-w-2xl">
            For trades, home services and other appointment-based businesses.
            Tick the boxes as you go, or run your own numbers; nothing is saved or sent.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <ul className="grid md:grid-cols-2 gap-6">
          {GUIDES.map((guide) => (
            <li key={guide.href} className="border border-line rounded-lg p-6 flex flex-col">
              <h2 className="font-display text-xl font-bold text-navy-ink">
                <Link href={guide.href} className="hover:underline">
                  {guide.title}
                </Link>
              </h2>
              <p className="text-ink-soft leading-relaxed mt-3 flex-1">{guide.description}</p>
              <Link
                href={guide.href}
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-deep mt-5 hover:underline"
              >
                {guide.kind === "article" ? "Read the guide" : "Open the checklist"}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="calculators" className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16 scroll-mt-24">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy-ink">Cost calculators</h2>
        <p className="text-ink-soft leading-relaxed mt-3 max-w-2xl">
          What is doing it by hand costing you? About a minute each, using only your own numbers, with the math
          shown on the result.
        </p>
        <ul className="grid md:grid-cols-3 gap-6 mt-6">
          {CALCULATORS.map((calc) => (
            <li key={calc.href} className="border border-line rounded-lg p-6 flex flex-col">
              <h3 className="font-display text-xl font-bold text-navy-ink">
                <Link href={calc.href} className="hover:underline">
                  {calc.name}
                </Link>
              </h3>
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
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              Rather talk it through?
            </h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
              Tell me what is not working. Every enquiry gets a personal reply.
            </p>
          </div>
          {/* The body call to action, "Book a free assessment" */}
          <AssessmentButton className="shrink-0" />
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
