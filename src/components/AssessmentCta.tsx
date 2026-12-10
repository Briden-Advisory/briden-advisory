// Calls to action. The free assessment sections stay as content; their
// button is the site's one call-to-action button, "Book a conversation"
// (Chris, Dec 9 2026). Every "Book a conversation" button uses the shared
// style in @/lib/ctaButton: navy fill, white text, rust accent.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Tier } from "@/lib/tiers";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";

export { CTA_BUTTON_CLASS };

// Facts about the assessment, worded as in Bertram's note and the
// "How it works" step.
const ASSESSMENT_POINTS = [
  "30 to 45 minutes, about how your business actually runs",
  "A written recommendation naming the right starting tier",
  "No obligation, and no pitch deck",
  "An honest \u201cnot yet\u201d if that is the answer",
];

/**
 * Button inside the free assessment sections. Renders the shared
 * "Book a conversation" button; a tier is still noted on the contact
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
  // Now renders the shared "Book a conversation" button; the tier is still
  // noted on the contact form through ?offer=.
  return (
    <ConversationButton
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
 * Free assessment card for the home page hero (Chris, Dec 9 2026). Same
 * navy card and content as the closing banner, stacked vertically for a
 * narrow column, with a rust base like the buttons. The duration is left
 * out while the 30 vs 30 to 45 minute question is unresolved.
 */
export function AssessmentHeroCard({ className = "" }: { className?: string }) {
  return (
    <div
      id="hero-assessment-card"
      className={`overflow-hidden bg-navy-deep text-white rounded-lg border-b-4 border-rust shadow-lg ${className}`}
    >
      {/* Feature photo: Chris's headshot runs edge to edge across the top of
          the card, cropped on face and shoulders, and fades into the navy. */}
      <div className="relative aspect-[10/9] sm:aspect-square">
        <Image
          src="/chris-briden-card.jpg"
          alt="Chris Briden"
          fill
          priority
          sizes="(min-width: 1024px) 416px, (min-width: 768px) 384px, 100vw"
          className="object-cover object-[50%_35%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[26%] bg-gradient-to-t from-navy-deep via-navy-deep/60 to-transparent"
        />
        <p className="absolute left-5 sm:left-7 bottom-2 font-display text-lg sm:text-xl font-bold drop-shadow">
          Chris Briden
        </p>
      </div>
      <div className="px-5 sm:px-7 pb-5 sm:pb-7 pt-1">
        <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">Not sure where to start?</h2>
        {/* Chris's one approved exception to the "Book a conversation" label. */}
        <Link
          href="/contact"
          data-cta="book-free-assessment"
          className={`${CTA_BUTTON_CLASS} px-6 py-3.5 mt-4 sm:mt-5 w-full text-base ring-offset-navy-deep ring-1 ring-white/50`}
        >
          Book a free assessment
          <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
        </Link>
      </div>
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
      <div className="bg-navy-deep text-white rounded-lg p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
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
        {!conversation && (
          <AssessmentLink tier={tier} className="shrink-0 ring-offset-navy-deep ring-1 ring-white/50" />
        )}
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
          <ConversationButton href={tier ? `/contact?offer=${tier.key}` : "/contact"} className="mt-6" />
        </div>
      )}
    </section>
  );
}
