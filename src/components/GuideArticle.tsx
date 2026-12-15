// A guide written as a short article (rather than a tick-box checklist),
// with a plain FAQ at the end. Same header, byline, related links and
// closing free assessment box as GuideChecklist, plus Article and
// FAQPage structured data.
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { AssessmentButton, QuizButton } from "@/components/AssessmentCta";
import { GUIDES, formatGuideDate, guideArticleJsonLd, type Guide } from "@/lib/guides";
import { SITE_URL } from "@/lib/seo";

export type ArticleSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  // Optional paragraphs after the bullets.
  after?: string[];
};

export type ArticleFaq = { q: string; a: string };

type GuideArticleProps = {
  guide: Guide;
  eyebrow: string;
  title: string;
  intro: string;
  sections: ArticleSection[];
  // A calculator or quiz callout placed after this many sections.
  tool?: { afterSection: number; heading: string; text: string; href: string; label: string };
  faqs: ArticleFaq[];
  related: { label: string; href: string }[];
  contactHref: string;
  sources?: { label: string; href: string }[];
};

function faqJsonLd(guide: Guide, faqs: ArticleFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": SITE_URL + guide.href + "#faq",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

const linkClass =
  "font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition";

export default function GuideArticle({
  guide,
  eyebrow,
  title,
  intro,
  sections,
  tool,
  faqs,
  related,
  contactHref,
  sources,
}: GuideArticleProps) {
  const published = formatGuideDate(guide.published);
  const updated = formatGuideDate(guide.updated);
  const otherGuides = GUIDES.filter((item) => item.href !== guide.href);

  const toolBox = tool && (
    <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Run your own numbers</p>
      <h2 className="font-display text-2xl font-bold mt-3">{tool.heading}</h2>
      <p className="text-white/85 leading-relaxed mt-3">{tool.text}</p>
      <Link
        href={tool.href}
        className="inline-flex items-center gap-1.5 font-semibold text-white border-b border-white/50 pb-0.5 hover:border-white transition mt-5"
      >
        {tool.label}
        <ArrowRight className="w-4 h-4 text-rust" />
      </Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideArticleJsonLd(guide, title)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(guide, faqs)) }}
      />
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">{eyebrow}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4">{title}</h1>
          <p className="text-sm text-ink-soft mt-5">
            By{" "}
            <Link
              href="/about"
              className="font-semibold text-navy-deep underline underline-offset-4 decoration-navy/40 hover:decoration-navy"
            >
              Chris Briden
            </Link>
            {" · "}
            Published <time dateTime={guide.published}>{published}</time>
            {updated !== published && (
              <>
                {" · "}
                Updated <time dateTime={guide.updated}>{updated}</time>
              </>
            )}
          </p>
          <p className="text-lg text-ink-soft leading-relaxed mt-6">{intro}</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-14 space-y-10">
        {sections.map((section, index) => (
          <div key={section.heading} className="space-y-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy-ink">
                {index + 1}. {section.heading}
              </h2>
              <div className="space-y-4 text-ink-soft leading-relaxed mt-4">
                {section.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                {section.bullets && (
                  <ul className="list-disc pl-5 space-y-2">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {section.after?.map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            {tool && tool.afterSection === index + 1 && toolBox}
          </div>
        ))}

        <div className="border-t border-line pt-10">
          <h2 className="font-display text-2xl font-bold text-navy-ink">Questions owners ask</h2>
          <div className="mt-4 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q}>
                <h3 className="font-semibold text-navy-ink text-lg">{faq.q}</h3>
                <p className="text-ink-soft leading-relaxed mt-2">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-line pt-10">
          <h2 className="font-display text-2xl font-bold text-navy-ink">Related</h2>
          <ul className="mt-4 space-y-2 leading-relaxed">
            {related.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {sources && sources.length > 0 && (
          <div className="border-t border-line pt-10">
            <h2 className="font-display text-2xl font-bold text-navy-ink">Official sources</h2>
            <ul className="mt-4 space-y-2 text-ink-soft leading-relaxed list-disc pl-5">
              {sources.map((source) => (
                <li key={source.href}>
                  <a
                    href={source.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-navy-deep underline underline-offset-4 decoration-navy/40 hover:decoration-navy"
                  >
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-line pt-10">
          <h2 className="font-display text-2xl font-bold text-navy-ink">More free guides</h2>
          <ul className="mt-4 space-y-2 leading-relaxed">
            {otherGuides.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep hover:underline mt-2"
              >
                All guides and calculators
                <ArrowRight className="w-4 h-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-navy-ink">Book a free assessment</h2>
          <p className="text-ink-soft leading-relaxed mt-2 max-w-xl">
            30 minutes about how your business actually runs. You get a written recommendation naming the
            right starting tier, or an honest &ldquo;not yet.&rdquo; No obligation.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 mt-5">
            {/* The body call to action, "Book a free assessment", with the quiz alongside */}
            <AssessmentButton href={contactHref} />
            <QuizButton />
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
