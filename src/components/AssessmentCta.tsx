// Calls to action (Chris, Dec 10 2026): "Book a conversation" lives only
// in the header and footer as the generic way to book time. Everywhere in
// the body of the site the call to action is "Book a free assessment",
// with the two minute quiz button alongside where it fits. Both use the
// shared style in @/lib/ctaButton: navy fill, white text, rust accent.
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Tier } from "@/lib/tiers";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";

export { CTA_BUTTON_CLASS };

// Facts about the assessment, worded as in Bertram's note and the
// "How it works" step.
const ASSESSMENT_POINTS = [
  "30 minutes, about how your business actually runs",
  "A written recommendation naming the right starting tier",
  "No obligation, and no pitch deck",
  "An honest \u201cnot yet\u201d if that is the answer",
];

/**
 * Button inside the free assessment sections. Renders the body call to
 * action, "Book a free assessment"; a tier is still noted on the contact
 * form through ?offer=.
 */
export function AssessmentLink({
  tier,
  href,
  className = "",
}: {
  tier?: Tier;
  href?: string;
  tone?: "navy" | "white";
  className?: string;
}) {
  // The tier is still noted on the contact form through ?offer=.
  return (
    <AssessmentButton
      href={href ?? (tier ? `/contact?offer=${tier.key}` : "/contact")}
      className={className}
    />
  );
}

/**
 * The "Book a conversation" button in the shared style (navy fill, white
 * text, rust bottom bar and rust arrow, rust hover/focus ring).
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
      className={`${CTA_BUTTON_CLASS} px-6 py-3 ${className}`}
    >
      Book a conversation
      <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
    </Link>
  );
}

/**
 * The body call to action, "Book a free assessment", in the same shared
 * style. Used everywhere in page bodies, including the quiz results;
 * "Book a conversation" is reserved for the header and footer.
 */
export function AssessmentButton({
  href = "/contact",
  className = "",
}: {
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      data-cta="book-free-assessment"
      className={`${CTA_BUTTON_CLASS} px-6 py-3 ${className}`}
    >
      Book a free assessment
      <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
    </Link>
  );
}

/**
 * The two minute quiz button, in the same shared style. Sits alongside
 * the assessment button where Chris wants both doors offered.
 */
export function QuizButton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href="/quiz"
      data-cta="take-quiz"
      className={`${CTA_BUTTON_CLASS} px-6 py-3 ${className}`}
    >
      Take the two minute quiz
      <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Dedicated free assessment block (home page and services page). */
export function AssessmentBlock({
  level = 2,
  className = "",
  bare = false,
}: {
  level?: 2 | 3;
  className?: string;
  /** Drop the block's own box when it sits inside a combined box (services page). */
  bare?: boolean;
}) {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <div className={`${bare ? "" : "border-2 border-navy-deep rounded-lg bg-paper p-6 sm:p-8 lg:p-10"} grid lg:grid-cols-[1.3fr_1fr] gap-8 items-center ${className}`}>
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Start here</p>
        <Heading className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
          Free assessment
        </Heading>
        <p className="text-lg text-ink-soft leading-relaxed mt-4 max-w-2xl">
          A 30 minute conversation about how your business actually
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
 * Closing free assessment banner. With `conversation`, a closing block
 * with the "Book a free assessment" button follows as the very page close.
 */
export function AssessmentBanner({
  tier,
  title,
  conversation = true,
  bothButtons = false,
  padding = "pb-16 sm:pb-20",
}: {
  tier?: Tier;
  title?: string;
  conversation?: boolean;
  /** Tier pages (Chris, Dec 10 2026): both doors inside the banner box. */
  bothButtons?: boolean;
  padding?: string;
}) {
  return (
    <section className={`max-w-6xl mx-auto px-4 sm:px-6 ${padding}`}>
      <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Free assessment</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold mt-3">
            {title ?? (tier ? `Not sure ${tier.name} is the right start?` : "Not sure where to start?")}
          </h2>
          <p className="text-white/80 leading-relaxed mt-3 max-w-2xl">
            Book a free 30 minute assessment. You get a written
            recommendation naming the right starting tier, or an honest
            &ldquo;not yet.&rdquo; No obligation.
          </p>
        </div>
        {bothButtons ? (
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
            <AssessmentLink tier={tier} className="ring-offset-navy-deep ring-1 ring-white/50" />
            <QuizButton className="ring-offset-navy-deep ring-1 ring-white/50" />
          </div>
        ) : (
          !conversation && (
            <AssessmentLink tier={tier} className="shrink-0 ring-offset-navy-deep ring-1 ring-white/50" />
          )
        )}
      </div>
      {conversation && <TalkThroughClose tier={tier} />}
    </section>
  );
}

/**
 * The "Rather talk it through first?" page close, with the assessment
 * button. Used by AssessmentBanner and on its own where a page drops the
 * banner but keeps the close (services page, Chris, Dec 10 2026).
 */
export function TalkThroughClose({
  tier,
  className = "",
}: {
  tier?: Tier;
  className?: string;
}) {
  return (
    <div className={`text-center mt-12 sm:mt-14 ${className}`}>
      <p className="font-display text-xl sm:text-2xl font-bold text-navy-ink">
        Rather talk it through first?
      </p>
      <p className="text-ink-soft leading-relaxed mt-2 max-w-xl mx-auto">
        Tell me what is not working. Every enquiry gets a personal reply,
        and the conversation is about your business, not a pitch.
      </p>
      <AssessmentButton href={tier ? `/contact?offer=${tier.key}` : "/contact"} className="mt-6" />
    </div>
  );
}
