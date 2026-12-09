// Tier layout used wherever the three tiers appear together (home page
// "Ways to get started" and the services page): Fix a Leak and The
// Digital Arm as two equal cards, One Front Door as a full-width band,
// then the a la carte list. Pieces are also exported for the tier pages.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import {
  A_LA_CARTE,
  DIGITAL_ARM_COPY,
  DIGITAL_ARM_TERM,
  FIX_A_LEAK_COPY,
  ONE_FRONT_DOOR,
  type TierCopy,
} from "@/lib/tiers";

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
 * Approved tier paragraph with its first sentence emphasized, plus an
 * optional contract term shown as its own line.
 */
export function TierCopyText({
  copy,
  term,
  tone = "dark",
  className = "",
}: {
  copy: TierCopy;
  term?: string;
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <p className={`leading-relaxed ${dark ? "text-white/75" : "text-ink-soft"} ${className}`}>
      <span className={`block font-display text-xl font-bold ${dark ? "text-white" : "text-navy-ink"}`}>
        {copy.lead}
      </span>{" "}
      <span className="block mt-2">{copy.rest}</span>
      {term && (
        <span className={`block mt-2 font-semibold ${dark ? "text-white" : "text-navy-ink"}`}>{term}</span>
      )}
    </p>
  );
}

/** One Front Door included list (two columns) and price block. */
export function OneFrontDoorDetails({
  showDetailsLink = false,
}: {
  showDetailsLink?: boolean;
}) {
  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_19rem] gap-8 lg:gap-10">
      <div>
        <p className="text-sm font-semibold text-white">{ONE_FRONT_DOOR.includedLabel}</p>
        <ul className="mt-4 grid md:grid-cols-2 gap-x-8 gap-y-3.5">
          {ONE_FRONT_DOOR.included.map((item) => (
            <li key={item} className="flex gap-3 leading-relaxed text-white/85">
              <CheckCircle2 className="w-5 h-5 text-white/50 shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-white/[0.06] border border-white/15 rounded-lg p-6 flex flex-col self-start">
        <p className="leading-relaxed text-white/75">
          <span className="block font-display text-2xl font-bold text-white leading-snug">
            {ONE_FRONT_DOOR.price.lead}
          </span>{" "}
          <span className="block mt-3">{ONE_FRONT_DOOR.price.rest}</span>
        </p>
        <Link
          href="/contact?offer=one-front-door"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-white text-navy-deep font-semibold hover:bg-mist transition mt-6"
        >
          Book a conversation
          <ArrowRight className="w-4 h-4" />
        </Link>
        {showDetailsLink && (
          <Link
            href="/services/one-front-door"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition mt-5 self-start"
          >
            See how One Front Door works
            <ArrowRight className="w-4 h-4" />
          </Link>
        )}
      </div>
    </div>
  );
}

/** "Add only what you need" a la carte list. */
export function ALaCarte({ level = 2, className = "" }: { level?: Level; className?: string }) {
  return (
    <div className={`border border-line rounded-lg overflow-hidden ${className}`}>
      <div className="bg-mist border-b border-line px-5 sm:px-6 py-4">
        <Heading level={level} className="font-display text-xl sm:text-2xl font-bold text-navy-ink">
          {A_LA_CARTE.heading}
        </Heading>
      </div>
      <ul className="divide-y divide-line">
        {A_LA_CARTE.items.map((item) => (
          <li
            key={item.label}
            className="px-5 sm:px-6 py-4 sm:flex sm:items-baseline sm:justify-between sm:gap-8"
          >
            <span className="font-semibold text-navy-ink">{item.label}</span>{" "}
            <span className="block sm:inline text-ink-soft mt-1 sm:mt-0 sm:text-right sm:max-w-md">
              {item.detail}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const CARDS = [
  {
    key: "fix-a-leak",
    name: "Fix a Leak",
    icon: "/fix-a-leak-icon.webp",
    copy: FIX_A_LEAK_COPY,
    term: undefined as string | undefined,
    href: "/services/fix-a-leak",
    linkLabel: "See the Fix a Leak jobs",
    anchor: "fix-a-leak" as string | undefined,
  },
  {
    key: "digital-arm",
    name: "The Digital Arm",
    icon: "/digital-arm-icon.webp",
    copy: DIGITAL_ARM_COPY,
    term: DIGITAL_ARM_TERM as string | undefined,
    href: "/services/digital-arm",
    linkLabel: "See how the Digital Arm works",
    anchor: "digital-arm" as string | undefined,
  },
];

/**
 * All three tiers plus a la carte.
 * `level` sets the heading level of the tier names (2 on the services page,
 * 3 on the home page under its section heading). `anchors` keeps the
 * services page anchors (#digital-arm, #procurement).
 */
export default function TierPricing({
  level = 2,
  anchors = false,
}: {
  level?: Level;
  anchors?: boolean;
}) {
  return (
    <div>
      <div className="grid md:grid-cols-2 gap-6">
        {CARDS.map((tier) => (
          <div
            key={tier.key}
            id={anchors ? tier.anchor : undefined}
            className="bg-navy-deep text-white rounded-lg p-6 sm:p-8 flex flex-col h-full scroll-mt-24"
          >
            <div className="flex items-center gap-4">
              <Image src={tier.icon} alt={tier.name} width={64} height={64} className="rounded-md shrink-0" />
              <Heading level={level} className="font-display text-2xl font-bold">
                {tier.name}
              </Heading>
            </div>
            <TierCopyText copy={tier.copy} term={tier.term} className="mt-5" />
            <div className="mt-auto pt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link
                href={`/contact?offer=${tier.key}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-white text-navy-deep font-semibold hover:bg-mist transition whitespace-nowrap shrink-0"
              >
                Book a conversation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={tier.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-white border-b border-white/40 pb-0.5 hover:border-white transition"
              >
                {tier.linkLabel}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* One Front Door: full-width featured band */}
      <div
        id={anchors ? "procurement" : undefined}
        className="relative bg-navy-ink text-white rounded-lg p-6 sm:p-8 lg:p-10 mt-6 scroll-mt-24"
      >
        {anchors && <span id="one-front-door" className="absolute top-0 scroll-mt-24" aria-hidden="true" />}
        <div className="flex items-center gap-4">
          <Image
            src="/one-front-door-icon.webp"
            alt={ONE_FRONT_DOOR.heading}
            width={64}
            height={64}
            className="rounded-md shrink-0"
          />
          <Heading level={level} className="font-display text-2xl sm:text-3xl font-bold">
            {ONE_FRONT_DOOR.heading}
          </Heading>
        </div>
        <p className="text-white/75 leading-relaxed mt-5 max-w-3xl text-lg">{ONE_FRONT_DOOR.intro}</p>
        <div className="border-t border-white/15 mt-7 pt-7">
          <OneFrontDoorDetails showDetailsLink />
        </div>
      </div>

      <div id={anchors ? "add-ons" : undefined} className="scroll-mt-24">
        <ALaCarte level={level} className="mt-6" />
      </div>
    </div>
  );
}

/** Price panel for an individual tier page. */
export function TierPriceNote({
  copy,
  term,
  className = "",
}: {
  copy: TierCopy;
  term?: string;
  className?: string;
}) {
  return (
    <div className={`bg-navy-deep text-white rounded-lg p-6 sm:p-8 max-w-3xl ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/50">Pricing</p>
      <TierCopyText copy={copy} term={term} className="mt-3" />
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
