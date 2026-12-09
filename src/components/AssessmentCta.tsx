// Free assessment calls to action, the site's conversion goal, and the
// single "Book a conversation" button.
//
// Rules (Bertram, Dec 2026):
// - "Book your free assessment" is the filled rust/orange button (white
//   text) wherever it appears, including the navbar and mobile book bar.
//   Tier blocks and tier pages name the tier as the starting point.
// - "Book a conversation" appears once per page, at the page close, as a
//   standard navy button (ConversationButton), plus the Contact form submit.
//   Do not use the rust colour for anything other than the assessment CTA.
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Tier } from "@/lib/tiers";

export const ASSESSMENT_LABEL = "Book your free assessment";

// Facts about the assessment, worded as in Bertram's note and the
// "How it works" step.
const ASSESSMENT_POINTS = [
  "30 to 45 minutes, about how your business actually runs",
  "A written recommendation naming the right starting tier",
  "No obligation, and no pitch deck",
  "An honest \u201cnot yet\u201d if that is the answer",
];

type Tone = "navy" | "white";

const TONES: Record<Tone, string> = {
  // Both tones use the rust fill (Chris, Dec 9 2026); the prop is kept so
  // existing call sites on light and dark panels do not change.
  navy: "bg-rust text-white hover:bg-rust-deep",
  white: "bg-rust text-white hover:bg-rust-deep",
};

/**
 * "Book your free assessment" button: filled rust/orange, white text.
 * With a tier: "Book your free assessment: start with <tier>", and the
 * contact form preselects that tier. Counted by the analytics click
 * listener as a free assessment click.
 */
export function AssessmentLink({
  tier,
  href,
  tone = "navy",
  className = "",
}: {
  tier?: Tier;
  // Optional destination override (for example a trade page's
  // `/contact?offer=<tier>`), so the form still notes the tier without
  // the tier name in the label. Defaults to the contact form.
  href?: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <Link
      href={href ?? (tier ? `/contact?offer=${tier.key}` : "/contact")}
      data-cta="book-free-assessment"
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md font-semibold transition ${TONES[tone]} ${className}`}
    >
      <span>
        {ASSESSMENT_LABEL}
        {tier && <>: start with {tier.name}</>}
      </span>
      <ArrowRight className="w-4 h-4 shrink-0" />
    </Link>
  );
}

/**
 * The once-per-page "Book a conversation" button: standard navy button,
 * same size as the other standard buttons. Use exactly once per page, at
 * the page close.
 */
export function ConversationButton({
  href = "/contact",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-cta="book-a-conversation"
      className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-navy-deep text-white font-semibold hover:bg-navy transition ${className}`}
    >
      Book a conversation
      <ArrowRight className="w-4 h-4 shrink-0" />
    </Link>
  );
}

/** Dedicated free assessment block (home page and services page). */
export function AssessmentBlock({
  level = 2,
  className = "",
}: {
  level?: 2 | 3;
  className?: string;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className={`border-2 border-navy-deep rounded-lg bg-paper p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center ${className}`}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Start here</p>
        <Heading className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Free assessment
        </Heading>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
          A 30 to 45 minute conversation about how your business actually
          runs. You get a written recommendation naming the right starting
          tier, or an honest &ldquo;not yet.&rdquo; It costs nothing, and you
          are under no obligation.
        </p>
        <AssessmentLink className="mt-7 px-6" />
      </div>
      <ul className="space-y-3">
        {ASSESSMENT_POINTS.map((point) => (
          <li key={point} className="flex gap-3 text-ink leading-relaxed">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-navy" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Closing free assessment banner. With `conversation`, the page's single
 * "Book a conversation" button follows as the very page close.
 */
export function AssessmentBanner({
  tier,
  title,
  conversation = true,
  padding = "pb-16 sm:pb-20",
}: {
  tier?: Tier;
  title?: string;
  conversation?: boolean;
  padding?: string;
}) {
  return (
    <section className={`max-w-6xl mx-auto px-4 sm:px-6 ${padding}`}>
      <div className="bg-navy-ink text-white rounded-lg p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Free assessment</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-3">
            {title ?? (tier ? `Not sure ${tier.name} is the right start?` : "Not sure where to start?")}
          </h2>
          <p className="text-white/80 leading-relaxed mt-3 max-w-2xl">
            Book a free 30 to 45 minute assessment. You get a written
            recommendation naming the right starting tier, or an honest
            &ldquo;not yet.&rdquo; No obligation.
          </p>
        </div>
        <AssessmentLink tier={tier} tone="white" className="px-6 shrink-0" />
      </div>
      {conversation && (
        <div className="text-center mt-12 sm:mt-14">
          <p className="font-display text-xl sm:text-2xl font-bold text-navy-ink">
            Rather talk it through first?
          </p>
          <p className="text-ink-soft leading-relaxed mt-2 max-w-xl mx-auto">
            Tell me what is not working. Every enquiry gets a personal reply,
            and the conversation is about your business, not a pitch.
          </p>
          <ConversationButton className="mt-6" />
        </div>
      )}
    </section>
  );
}
