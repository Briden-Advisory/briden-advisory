import Link from "next/link";
import MobileBookBar from "@/components/MobileBookBar";
import { SOLUTIONS } from "@/lib/solutions";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/services#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const SERVICES = [
  { label: "Fix a Leak", href: "/services/fix-a-leak" },
  { label: "The Digital Arm", href: "/services/digital-arm" },
  { label: "One Front Door", href: "/services/one-front-door" },
];

const GUIDES = [
  { label: "All guides", href: "/guides" },
  { label: "The enquiry you answered too late", href: "/guides/missed-call-checklist" },
  { label: "Front office checklist", href: "/guides/front-office-checklist" },
  { label: "Quote follow-up checklist", href: "/guides/quote-follow-up-checklist" },
  { label: "Texting customers: CASL basics", href: "/guides/texting-customers-casl" },
  { label: "Asking for Google reviews", href: "/guides/asking-for-google-reviews" },
  { label: "Enquiries that arrive after hours", href: "/guides/after-hours-call-coverage" },
  { label: "Stop losing jobs to missed calls", href: "/guides/stop-losing-jobs-to-missed-calls" },
  { label: "What to automate first", href: "/guides/what-to-automate-first" },
  { label: "Using AI safely", href: "/guides/using-ai-safely" },
  { label: "Cost calculators", href: "/calculators" },
];

const TRADES = [
  { label: "HVAC companies", href: "/trades/hvac" },
  { label: "Plumbers", href: "/trades/plumbing" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-white/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 max-[359px]:flex-col max-[359px]:items-start max-[359px]:gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/ba-badge-light.svg" alt="" aria-hidden="true" className="block h-12 sm:h-14 w-auto shrink-0" />
              <div>
                <p className="font-display text-2xl font-bold text-white leading-none">
                  Briden Advisory
                </p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/50 mt-2 max-[413px]:tracking-normal max-[359px]:tracking-[0.18em]">
                  AI Consulting for Small Businesses
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/60 mt-5 max-w-sm">
              Your own AI assistant, set up and trained for your business,
              for GTA trades and appointment-based businesses, with fixed,
              published prices. Founded and run by Chris Briden.
            </p>
            <p className="text-sm text-white/60 mt-4">
              Serving small businesses across the Greater Toronto Area, from a base in Vaughan, Ontario.
            </p>
          </div>

          {/* Site */}
          <div>
            <h2 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              Site
            </h2>
            <ul className="space-y-2 text-sm">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-semibold text-white mb-3 mt-6 text-sm uppercase tracking-wider">
              Solutions
            </h2>
            <ul className="space-y-2 text-sm">
              {SOLUTIONS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
              Services
            </h2>
            <ul className="space-y-2 text-sm">
              {SERVICES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-semibold text-white mb-3 mt-6 text-sm uppercase tracking-wider">
              Trades
            </h2>
            <ul className="space-y-2 text-sm">
              {TRADES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="font-semibold text-white mb-3 mt-6 text-sm uppercase tracking-wider">
              Guides
            </h2>
            <ul className="space-y-2 text-sm">
              {GUIDES.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 mt-10 pt-6 text-xs text-white/60 flex flex-wrap gap-x-5 gap-y-2">
          <span>&copy; 2026 Briden Advisory. All rights reserved.</span>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-white transition">
            Terms
          </Link>
          <a
            href="https://www.linkedin.com/in/chrisbriden/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            LinkedIn
          </a>
        </div>
      </div>
      <MobileBookBar />
    </footer>
  );
}
