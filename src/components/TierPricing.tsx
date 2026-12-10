// Tier layout used wherever the three tiers appear together (home page
// "Ways to get started" and the services page): three tier cards with
// name, price, descriptor, bullets, a link to the tier page and a
// "See a demo" and quiz text links to the tier page and the quiz. The upgrade path, care plan, how-it-works and price panel
// pieces are also exported for the services and tier pages.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { AssessmentLink } from "@/components/AssessmentCta";
import { ADD_ONS, CARE_PLAN, GUARANTEE, HOW_IT_WORKS, TIERS, UPGRADE_PATH, type Tier } from "@/lib/tiers";

type Level = 2 | 3;

function Heading({
  level,
  className,
  children,
}: {
  level: Level;
  className: string;
  children: React.ReactNode;
}) {
  return level === 2 ? (
    <h2 className={className}>{children}</h2>
  ) : (
    <h3 className={className}>{children}</h3>
  );
}

/**
 * "Book your free assessment: start with <tier>" link (filled rust/orange,
 * white text); counted by the analytics click listener as a free
 * assessment click.
 */
export function TierBookLink({
  tier,
  tone = "light",
  className = "",
}: {
  tier: Tier;
  tone?: "light" | "dark";
  className?: string;
}) {
  return <AssessmentLink tier={tier} tone={tone === "light" ? "white" : "navy"} className={className} />;
}

/** Bullet list for a tier, with its "Everything in ..., plus:" label. */
export function TierBullets({
  tier,
  count,
  tone = "dark",
  className = "",
}: {
  tier: Tier;
  count?: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  const items = count ? tier.bullets.slice(0, count) : tier.bullets;
  return (
    <div className={className}>
      {tier.includesLabel && (
        <p className={`text-sm font-semibold ${dark ? "text-white" : "text-navy-ink"}`}>{tier.includesLabel}</p>
      )}
      <ul className={`${tier.includesLabel ? "mt-3" : ""} space-y-2.5`}>
        {items.map((item) => (
          <li key={item} className={`flex gap-3 leading-relaxed ${dark ? "text-white/85" : "text-ink-soft"}`}>
            <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${dark ? "text-white/50" : "text-navy"}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * All three tiers.
 * `level` sets the heading level of the tier names (2 on the services page,
 * 3 on the home page under its section heading). `anchors` keeps the
 * services page anchors (#fix-a-leak, #digital-arm, #one-front-door and the
 * older #procurement). `topBullets` shows only the first few bullets of
 * each tier, with a link to the tier page for the rest.
 */
export default function TierPricing({
  level = 2,
  anchors = false,
  topBullets,
}: {
  level?: Level;
  anchors?: boolean;
  topBullets?: number;
}) {
  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {TIERS.map((tier) => {
        return (
          <div
            key={tier.key}
            id={anchors ? tier.key : undefined}
            className="relative bg-navy-deep text-white rounded-lg p-6 sm:p-8 flex flex-col h-full scroll-mt-24"
          >
            {anchors && tier.key === "one-front-door" && (
              <span id="procurement" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
            )}
            <div className="flex items-center gap-4">
              <Image src={tier.icon} alt={tier.name} width={56} height={56} className="rounded-md shrink-0" />
              <Heading level={level} className="font-display text-2xl font-bold">
                {tier.name}
              </Heading>
            </div>
            <p className="font-display text-3xl font-bold mt-5">{tier.price}</p>
            <p className="text-lg text-white/85 leading-snug mt-1.5">{tier.descriptor}</p>
            <TierBullets
              tier={tier}
              count={topBullets}
              className="border-t border-white/15 mt-5 pt-5"
            />
            <div className="mt-auto pt-7 flex flex-col items-start gap-4">
              <Link
                href={tier.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition"
              >
                See everything in {tier.name}
                <ArrowRight className="w-4 h-4" />
              </Link>
              {/* "See a demo" and the quiz: plain text links, not buttons
                  (Chris, Dec 10 2026). The demo link opens the tier page,
                  where the demo sits at the top. */}
              <Link
                href={tier.href}
                data-cta="see-a-demo"
                aria-label={`See a demo of ${tier.name}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition"
              >
                See a demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/quiz"
                data-cta="take-quiz"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition"
              >
                Take the two minute quiz
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** The 30-day promise, shown wherever the prices are. No button. */
export function ThirtyDayPromise({ className = "" }: { className?: string }) {
  return (
    <div className={`border-l-4 border-rust bg-mist rounded-r-lg p-6 sm:p-8 ${className}`}>
      <p className="text-ink-soft leading-relaxed text-lg">
        <strong className="font-display font-bold text-navy-ink">{GUARANTEE.lead}</strong> {GUARANTEE.rest}
      </p>
    </div>
  );
}

/** Upgrade path in the same panel layout as the 30-day promise (services page, Chris, Dec 10 2026). */
export function UpgradePromise({ className = "" }: { className?: string }) {
  return (
    <div className={`border-l-4 border-rust bg-mist rounded-r-lg p-6 sm:p-8 ${className}`}>
      <p className="text-ink-soft leading-relaxed text-lg">
        <strong className="font-display font-bold text-navy-ink">{UPGRADE_PATH.lead}</strong> {UPGRADE_PATH.rest}
      </p>
    </div>
  );
}

/** Upgrade path block (services page and every tier page). */
export function UpgradePath({ level = 2, className = "" }: { level?: Level; className?: string }) {
  return (
    <div className={`border border-line rounded-lg p-6 sm:p-8 ${className}`}>
      <Heading level={level} className="font-display text-2xl font-bold text-navy-ink">
        {UPGRADE_PATH.lead}
      </Heading>
      <p className="text-ink-soft leading-relaxed mt-3">{UPGRADE_PATH.rest}</p>
    </div>
  );
}

/** Optional care plan block (services page and every tier page). */
export function CarePlan({ level = 2, className = "" }: { level?: Level; className?: string }) {
  return (
    <div className={`bg-mist border border-line rounded-lg p-6 sm:p-8 ${className}`}>
      <Heading level={level} className="font-display text-2xl font-bold text-navy-ink">
        {CARE_PLAN.lead}
      </Heading>
      <p className="text-ink-soft leading-relaxed mt-3">{CARE_PLAN.rest}</p>
    </div>
  );
}

/** Upgrade path and care plan side by side. */
export function UpgradeAndCare({ level = 2, className = "" }: { level?: Level; className?: string }) {
  return (
    <div className={`grid md:grid-cols-2 gap-6 ${className}`}>
      <UpgradePath level={level} />
      <CarePlan level={level} />
    </div>
  );
}

/** Short add-ons list (services page). No fixed prices: each add-on is priced in the proposal. */
export function AddOns({ level = 2, className = "", carePlanFirst = false }: { level?: Level; className?: string; carePlanFirst?: boolean }) {
  return (
    <div className={`border border-line rounded-lg overflow-hidden ${className}`}>
      <div className="bg-mist border-b border-line px-5 sm:px-6 py-4">
        <Heading level={level} className="font-display text-xl sm:text-2xl font-bold text-navy-ink">
          {ADD_ONS.heading}
        </Heading>
      </div>
      <ul className="divide-y divide-line">
        {carePlanFirst && (
          <li className="px-5 sm:px-6 py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-8">
            <span className="font-bold text-navy-ink">{CARE_PLAN.lead}</span>{" "}
            <span className="block sm:inline text-ink-soft mt-1 sm:mt-0 sm:text-right sm:max-w-md">
              {CARE_PLAN.rest}
            </span>
          </li>
        )}
        {ADD_ONS.items.map((item) => (
          <li
            key={item.label}
            className="px-5 sm:px-6 py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-8"
          >
            <span className="font-semibold text-navy-ink">{item.label}:</span>{" "}
            <span className="block sm:inline text-ink-soft mt-1 sm:mt-0 sm:text-right sm:max-w-md">
              {item.detail}
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line px-5 sm:px-6 py-4 text-sm text-ink-soft leading-relaxed">
        {ADD_ONS.note}
      </p>
    </div>
  );
}

/** The four "How it works" steps. */
export function HowItWorksSteps({ className = "" }: { className?: string }) {
  return (
    <ol className={`grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ${className}`}>
      {HOW_IT_WORKS.map((item, index) => (
        <li key={item.title} className="border-t-2 border-navy pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Step {index + 1}</p>
          <h3 className="font-display text-xl font-bold text-navy-ink mt-2">{item.title}</h3>
          <p className="text-ink-soft leading-relaxed mt-2.5">{item.desc}</p>
        </li>
      ))}
    </ol>
  );
}

/** Price panel for an individual tier page. */
export function TierPriceNote({ tier, className = "" }: { tier: Tier; className?: string }) {
  return (
    <div className={`bg-navy-deep text-white rounded-lg p-6 sm:p-8 max-w-3xl ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">Fixed price</p>
      <p className="font-display text-4xl font-bold mt-3">{tier.price}</p>
      <p className="text-lg text-white/85 mt-2">{tier.descriptor}</p>
      <Link
        href="/services#pricing"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-5"
      >
        Compare all three tiers
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
