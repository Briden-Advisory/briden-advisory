// A demo with its heading and, optionally, the single "Book a conversation"
// button under it. Pages that already use up their button allowance pass
// showButton={false}.
import DemoPlayer from "@/components/DemoPlayer";
import { ConversationButton } from "@/components/AssessmentCta";
import type { Demo } from "@/lib/demos";

export default function DemoSection({
  demo,
  showButton = true,
  contactHref = "/contact",
  headingLevel = 2,
  className = "",
}: {
  demo: Demo;
  showButton?: boolean;
  contactHref?: string;
  headingLevel?: 2 | 3;
  className?: string;
}) {
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">
        See it work · {demo.tier} · {demo.seconds}
      </p>
      <Heading className="font-display text-3xl sm:text-4xl font-bold text-navy-ink mt-3">
        {demo.title}
      </Heading>
      <p className="text-lg text-ink-soft leading-relaxed mt-3 max-w-2xl">{demo.intro}</p>
      <div className="mt-8">
        <DemoPlayer demo={demo} />
      </div>
      {showButton && <ConversationButton href={contactHref} className="mt-8" />}
    </div>
  );
}
