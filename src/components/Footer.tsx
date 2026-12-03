import Link from "next/link";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const PRACTICES = [
  { label: "AI for Your Business", href: "/services/one-front-door#ai" },
  { label: "Go-to-Market and Leads", href: "/services/one-front-door#go-to-market" },
  { label: "Sales", href: "/services/one-front-door#sales" },
  { label: "Technology Procurement", href: "/services/one-front-door" },
  { label: "Business Strategy", href: "/services/one-front-door#strategy" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-ink text-white/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <p className="font-display text-2xl font-bold text-white leading-none">
              Briden Advisory
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mt-2">
              AI Consulting for Small Businesses
            </p>
            <p className="text-sm leading-relaxed text-white/60 mt-5 max-w-sm">
              Practical AI, lead generation, sales process and strategy help
              for small businesses, backed by twenty years of
              enterprise sales leadership. Founded and run by Chris Briden.
            </p>
            <p className="text-sm text-white/60 mt-4">
              Serving small businesses across the Greater Toronto Area, from a base in Vaughan, Ontario.
            </p>
          </div>

          {/* Site */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              Site
            </h4>
            <ul className="space-y-2 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Practices */}
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              How I help
            </h4>
            <ul className="space-y-2 text-sm">
              {PRACTICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-white/40 flex flex-wrap gap-x-5 gap-y-2">
          <span>&copy; 2026 Briden Advisory. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white transition">
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
}
