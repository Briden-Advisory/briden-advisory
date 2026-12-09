// "Which one fits?": a compact guide to the three tiers with their
// starting prices. Prices restate the approved tier copy.
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const CHOICES = [
  {
    name: "Fix a Leak",
    fit: "You can name the one thing costing you jobs, or want a written fix list first.",
    price: "C$500 diagnostic",
    href: "#fix-a-leak",
  },
  {
    name: "The Digital Arm",
    fit: "You want your CRM, booking, follow-up and reviews built with you and managed by us.",
    price: "C$1,500, then C$650 a month, month to month; C$585 a month on a 12-month commitment",
    href: "#digital-arm",
  },
  {
    name: "One Front Door",
    fit: "You also want every call answered around the clock and your marketing kept moving.",
    price: "C$3,500, then C$1,200 a month",
    href: "#one-front-door",
  },
];

export default function TierChooser({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy">Which one fits?</p>
      <ul className="mt-3 grid md:grid-cols-3 gap-3">
        {CHOICES.map((choice) => (
          <li key={choice.name}>
            <Link
              href={choice.href}
              className="group flex flex-col h-full border border-line rounded-lg p-4 sm:p-5 hover:border-navy hover:bg-mist transition"
            >
              <span className="font-display text-lg font-bold text-navy-ink">{choice.name}</span>
              <span className="text-sm text-ink-soft leading-relaxed mt-1.5">{choice.fit}</span>
              <span className="mt-auto pt-3 flex items-center justify-between gap-3 text-sm font-semibold text-navy-deep">
                {choice.price}
                <ArrowRight className="w-4 h-4 shrink-0 transition group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
