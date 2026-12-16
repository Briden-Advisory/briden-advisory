"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/services#pricing" },
  { label: "Guides", href: "/guides" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-paper/95 backdrop-blur border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[4.5rem] gap-4">
          {/* Badge logo plus the existing text wordmark */}
          <Link href="/" aria-label="Briden Advisory" className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/ba-badge-dark.svg" alt="" aria-hidden="true" className="block h-10 sm:h-11 w-auto shrink-0" />
            <span className="block">
              <span className="block font-display text-xl sm:text-2xl font-bold leading-none text-navy-ink">
                Briden Advisory
              </span>
              <span className="block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] max-[429px]:tracking-normal text-navy mt-1">
                AI Consulting for Small Businesses
              </span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-1.5 xl:px-3 py-2 rounded-md text-sm font-medium text-ink-soft hover:text-navy-ink hover:bg-mist transition"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              data-cta="book-a-conversation"
              className={`${CTA_BUTTON_CLASS} ml-3 px-4 py-2 text-sm whitespace-nowrap shrink-0`}
            >
              Book a conversation
              <ArrowRight className="w-4 h-4 shrink-0 text-rust transition group-hover:translate-x-0.5" />
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            className="lg:hidden shrink-0 p-2 rounded-md text-ink-soft hover:bg-mist"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <nav className="lg:hidden border-t border-line bg-paper px-4 py-3" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-2 py-2.5 rounded-md text-sm font-medium text-ink hover:bg-mist transition"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            data-cta="book-a-conversation"
            className={`${CTA_BUTTON_CLASS} mt-2 w-full px-4 py-3 text-sm`}
          >
            Book a conversation
            <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
          </Link>
        </nav>
      )}
    </header>
  );
}
