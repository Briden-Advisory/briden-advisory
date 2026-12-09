import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight } from "lucide-react";
import { GUIDES, formatGuideDate, guideArticleJsonLd, type Guide } from "@/lib/guides";

export type ChecklistSection = {
  heading: string;
  items: string[];
};

type GuideChecklistProps = {
  // The guide's entry in src/lib/guides.ts: its URL and real dates.
  guide: Guide;
  eyebrow: string;
  title: string;
  intro: string;
  sections: ChecklistSection[];
  answersHeading: string;
  answers: string[];
  offerHref: string;
  offerLabel: string;
  contactHref: string;
  // Optional official sources listed after the answers.
  sources?: { label: string; href: string }[];
};

function slug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// A printable, tick-as-you-go checklist page. The boxes are plain
// checkboxes for the reader's own use; nothing is saved or sent.
export default function GuideChecklist({
  guide,
  eyebrow,
  title,
  intro,
  sections,
  answersHeading,
  answers,
  offerHref,
  offerLabel,
  contactHref,
  sources,
}: GuideChecklistProps) {
  const published = formatGuideDate(guide.published);
  const updated = formatGuideDate(guide.updated);
  const otherGuides = GUIDES.filter((item) => item.href !== guide.href);

  return (
    <div className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(guideArticleJsonLd(guide, title)) }}
      />
      <Navbar />
      <main>

      <section className="border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-navy">
            {eyebrow}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.1] text-navy-ink mt-4">
            {title}
          </h1>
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
        {sections.map((section, sectionIndex) => (
          <div key={section.heading}>
            <h2 className="font-display text-2xl font-bold text-navy-ink">
              {sectionIndex + 1}. {section.heading}
            </h2>
            <ul className="mt-4 space-y-3">
              {section.items.map((item, itemIndex) => {
                const id = `${slug(section.heading)}-${itemIndex + 1}`;
                return (
                  <li key={item} className="flex items-start gap-3">
                    <input
                      id={id}
                      type="checkbox"
                      className="mt-1.5 h-4 w-4 shrink-0 rounded border-line accent-navy-deep"
                    />
                    <label htmlFor={id} className="text-ink-soft leading-relaxed">
                      {item}
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}

        <div className="border-t border-line pt-10">
          <h2 className="font-display text-2xl font-bold text-navy-ink">{answersHeading}</h2>
          <div className="space-y-4 text-ink-soft leading-relaxed mt-4">
            {answers.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href={offerHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition mt-5"
          >
            {offerLabel}
            <ArrowRight className="w-4 h-4" />
          </Link>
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
          <h2 className="font-display text-2xl font-bold text-navy-ink">More free checklists</h2>
          <ul className="mt-4 space-y-2 leading-relaxed">
            {otherGuides.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-semibold text-navy-deep border-b border-navy/40 pb-0.5 hover:border-navy transition"
                >
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/guides"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-deep hover:underline mt-2"
              >
                All guides
                <ArrowRight className="w-4 h-4" />
              </Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 sm:px-6 pb-14 sm:pb-16">
        <div className="bg-mist border border-line rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-ink">Book a conversation</h2>
            <p className="text-ink-soft leading-relaxed mt-2 max-w-md">
              Tell me which box hurts most. Every enquiry gets a personal
              reply, and the first conversation is about your business, not
              a pitch.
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
