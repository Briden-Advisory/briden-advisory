// Shared layout for the local solution pages under /solutions. Each page
// answers one search intent: the problem, what the fix looks like, which
// tier fits, a short FAQ (also published as FAQPage JSON-LD) and links to
// the related guide, demo, quiz and service page. Body calls to action are
// "Book a free assessment" and the two minute quiz, never "Book a
// conversation" (header and footer only).
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AssessmentBanner, AssessmentButton, QuizButton } from "@/components/AssessmentCta";
import { CARE_PLAN, type Tier } from "@/lib/tiers";
import { SITE_URL } from "@/lib/seo";

export type SolutionProblem = { title: string; desc: string };
export type SolutionFit = { tier: Tier; why: string };
export type SolutionFaq = { q: string; a: string };
export type SolutionLink = { label: string; href: string; desc: string };

type SolutionPageProps = {
  path: string;
  eyebrow: string;
  title: string;
  intro: string;
  problemsHeading: string;
  problems: SolutionProblem[];
  fixHeading: string;
  fixIntro: string;
  fixPoints: string[];
  fitHeading: string;
  fits: SolutionFit[];
  // Extra lines under the tier cards, for example the voice add-on or CASL line.
  fitNotes?: string[];
  faqs: SolutionFaq[];
  related: SolutionLink[];
  contactHref: string;
  bannerTitle: string;
  // Tier noted on the contact form from the closing banner, through ?offer=.
  bannerTier?: Tier;
};

function faqJsonLd(path: string, faqs: SolutionFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    url: `${SITE_URL}${path}`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

export default function SolutionPage({
  path,
  eyebrow,
  title,
  intro,
  problemsHeading,
  problems,
  fixHeading,
  fixIntro,
  fixPoints,
  fitHeading,
  fits,
  fitNotes = [],
  faqs,
  related,
  contactHref,
  bannerTitle,
  bannerTier,
}: SolutionPageProps) {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(path, faqs)) }}
      />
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
            <AssessmentButton href={contactHref} />
            <QuizButton />
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="bg-mist border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">{problemsHeading}</h2>
          <div className="grid sm:grid-cols-2 gap-5 mt-8">
            {problems.map((problem) => (
              <div key={problem.title} className="bg-paper border border-line rounded-lg p-6">
                <h3 className="font-display text-xl font-bold text-navy-ink">{problem.title}</h3>
                <p className="text-ink-soft leading-relaxed mt-2">{problem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What the fix looks like */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">{fixHeading}</h2>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-3xl">{fixIntro}</p>
        <ul className="space-y-3 mt-8 max-w-3xl">
          {fixPoints.map((point) => (
            <li key={point} className="flex gap-3 text-ink leading-relaxed">
              <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-navy" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Which package fits */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">{fitHeading}</h2>
        <div className={`grid gap-5 mt-8 ${fits.length > 2 ? "md:grid-cols-3" : fits.length === 2 ? "md:grid-cols-2" : ""}`}>
          {fits.map(({ tier, why }) => (
            <div key={tier.key} className="bg-navy-deep text-white rounded-lg p-6 flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
                {tier.price}, fixed
              </p>
              <h3 className="font-display text-2xl font-bold mt-2">{tier.name}</h3>
              <p className="text-white/90 font-semibold leading-relaxed mt-2">{tier.descriptor}</p>
              <p className="text-white/75 leading-relaxed mt-3 flex-1">{why}</p>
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
        <div className="max-w-3xl mt-8 space-y-4">
          {fitNotes.map((note) => (
            <p key={note} className="text-ink-soft leading-relaxed">{note}</p>
          ))}
          <p className="text-ink-soft leading-relaxed">
            <span className="font-semibold text-navy-deep">{CARE_PLAN.lead}</span> {CARE_PLAN.rest}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-mist border-y border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">Questions owners ask</h2>
          <dl className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="bg-paper border border-line rounded-lg p-6">
                <dt className="font-display text-lg font-bold text-navy-ink">{faq.q}</dt>
                <dd className="text-ink-soft leading-relaxed mt-2">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Related */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy-ink">Keep reading</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {related.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group border border-line rounded-lg p-5 hover:border-navy hover:bg-mist transition flex flex-col"
            >
              <span className="font-semibold text-navy-deep inline-flex items-center gap-1.5">
                {link.label}
                <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
              </span>
              <span className="text-sm text-ink-soft leading-relaxed mt-2">{link.desc}</span>
            </Link>
          ))}
        </div>
      </section>

      <AssessmentBanner tier={bannerTier} title={bannerTitle} conversation={false} bothButtons />

      </main>
      <Footer />
    </div>
  );
}
