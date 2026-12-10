import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Quiz from "@/components/Quiz";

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
      </main>
      <Footer />
    </div>
  );
}
