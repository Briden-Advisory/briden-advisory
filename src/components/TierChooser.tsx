// "Which one fits?": a compact guide to the three tiers with their
// descriptors and fixed prices, linking to each tier on the services page.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TIERS } from "@/lib/tiers";

export default function TierChooser({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Which one fits?</p>
      <ul className="mt-3 grid md:grid-cols-3 gap-3">
        {TIERS.map((tier) => (
          <li key={tier.key}>
            <Link
              href={`#${tier.key}`}
              className="group flex flex-col h-full border border-line rounded-lg p-4 sm:p-5 hover:border-navy hover:bg-mist transition"
            >
              <span className="font-display text-lg font-bold text-navy-ink">{tier.name}</span>
              <span className="text-sm text-ink-soft leading-relaxed mt-1.5">{tier.descriptor}</span>
              <span className="mt-auto pt-3 flex items-center justify-between gap-3 text-sm font-semibold text-navy-deep">
                {tier.price}
                <ArrowRight className="w-4 h-4 shrink-0 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
