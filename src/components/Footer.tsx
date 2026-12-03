import Link from "next/link";
import Logo from "@/components/Logo";

const PILLARS = [
  { label: "EDC", href: "/edc" },
  { label: "Bags", href: "/bags" },
  { label: "Camping & Outdoors", href: "/camping" },
  { label: "Travel", href: "/travel" },
  { label: "Tech Carry", href: "/tech-carry" },
  { label: "Ruck", href: "/ruck" },
];

const READ = [
  { label: "Reviews", href: "/reviews" },
  { label: "Blog & Guides", href: "/blog" },
  { label: "Newsletter", href: "/#newsletter" },
  { label: "About", href: "/about" },
];

const COMPANY = [
  { label: "About", href: "/about" },
  { label: "Trust & Safety", href: "/trust-safety" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-ink text-cream/75">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" aria-label="The Carry Collective — home">
              <Logo height={52} textClassName="text-cream" />
            </Link>
            <p className="text-sm leading-relaxed text-cream/60 mt-4 max-w-xs">
              Field notes on the gear you carry — every day, on the trail, and
              on the road. Expert reviews and buyer&apos;s guides, nothing else.
            </p>
            <p className="text-sm text-cream/60 mt-3">
              <a
                href="mailto:support@jointhecarry.com"
                className="text-tan hover:text-cream transition"
              >
                support@jointhecarry.com
              </a>
            </p>
            <p className="text-xs text-cream/40 mt-1 font-medium">
              jointhecarry.com
            </p>
          </div>

          {/* Pillars */}
          <div>
            <h4 className="font-display font-bold text-cream mb-3 text-sm uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-sm">
              {PILLARS.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="hover:text-rust transition">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Read */}
          <div>
            <h4 className="font-display font-bold text-cream mb-3 text-sm uppercase tracking-wider">
              Read
            </h4>
            <ul className="space-y-2 text-sm">
              {READ.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="hover:text-rust transition">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-cream mb-3 text-sm uppercase tracking-wider">
              Company
            </h4>
            <ul className="space-y-2 text-sm">
              {COMPANY.map((p) => (
                <li key={p.label}>
                  <Link href={p.href} className="hover:text-rust transition">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-center text-xs text-cream/40">
          &copy; 2026 The Carry Collective. All rights reserved. Some links are
          affiliate links — they keep the field notes free.
        </div>
      </div>
    </footer>
  );
}
