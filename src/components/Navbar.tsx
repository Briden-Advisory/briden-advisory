"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  Pocket,
  Backpack,
  Tent,
  Plane,
  Cpu,
  Dumbbell,
  Mail,
} from "lucide-react";
import Logo from "@/components/Logo";

interface NavPillar {
  label: string;
  href: string;
  icon: React.ElementType;
  isNew?: boolean;
  subs: { label: string; href: string }[];
}

const NAV_PILLARS: NavPillar[] = [
  {
    label: "EDC",
    href: "/edc",
    icon: Pocket,
    subs: [
      { label: "Knives & Blades", href: "/edc/knives" },
      { label: "Wallets & Organizers", href: "/edc/wallets" },
      { label: "Flashlights", href: "/edc/flashlights" },
      { label: "Multi-Tools", href: "/edc/multi-tools" },
      { label: "Pens & Writing", href: "/edc/pens" },
      { label: "Watches & Accessories", href: "/edc/accessories" },
    ],
  },
  {
    label: "Bags",
    href: "/bags",
    icon: Backpack,
    subs: [
      { label: "Backpacks", href: "/bags/backpacks" },
      { label: "Sling Bags", href: "/bags/slings" },
      { label: "Messengers & Briefcases", href: "/bags/messengers" },
      { label: "Duffels", href: "/bags/duffels" },
      { label: "Totes", href: "/bags/totes" },
    ],
  },
  {
    label: "Camping & Outdoors",
    href: "/camping",
    icon: Tent,
    isNew: true,
    subs: [
      { label: "Tents & Shelter", href: "/camping" },
      { label: "Sleep System", href: "/camping" },
      { label: "Camp Kitchen", href: "/camping" },
      { label: "Packs & Footwear", href: "/camping" },
      { label: "Camp Comfort", href: "/camping" },
      { label: "Power & Water", href: "/camping" },
    ],
  },
  {
    label: "Travel",
    href: "/travel",
    icon: Plane,
    subs: [
      { label: "Carry-On", href: "/travel/carry-on" },
      { label: "One-Bag Travel", href: "/travel/one-bag" },
      { label: "Packing", href: "/travel/packing" },
      { label: "Travel Accessories", href: "/travel/accessories" },
      { label: "Airline Guides", href: "/travel/airline-guides" },
    ],
  },
  {
    label: "Tech Carry",
    href: "/tech-carry",
    icon: Cpu,
    isNew: true,
    subs: [
      { label: "Pouches & Organization", href: "/tech-carry" },
      { label: "Tech Slings", href: "/tech-carry" },
      { label: "Power & Adapters", href: "/tech-carry" },
      { label: "Tech Kits", href: "/tech-carry" },
      { label: "Organizing Your Tech", href: "/tech-carry" },
    ],
  },
  {
    label: "Ruck",
    href: "/ruck",
    icon: Dumbbell,
    subs: [
      { label: "Rucksacks & Packs", href: "/ruck/rucksacks" },
      { label: "Vests & Plates", href: "/ruck/vests" },
      { label: "Footwear", href: "/ruck/footwear" },
      { label: "Training", href: "/ruck/training" },
      { label: "Events", href: "/ruck/events" },
      { label: "Ruck Clubs", href: "/ruck/clubs" },
    ],
  },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPillar, setOpenPillar] = useState<string | null>(null);

  return (
    <nav className="sticky top-0 z-50 bg-navy-deep text-cream shadow-lg shadow-navy-ink/30">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        <div className="flex items-center justify-between h-16 sm:h-[4.5rem] gap-2">
          {/* Logo */}
          <Link href="/" className="shrink-0" aria-label="The Carry Collective — home">
            <Logo height={44} textClassName="text-cream hidden min-[420px]:flex" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-0.5">
            {NAV_PILLARS.map((pillar) => (
              <div key={pillar.label} className="relative group">
                <Link
                  href={pillar.href}
                  className="flex items-center gap-1 px-2.5 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-medium text-cream/85 hover:text-white hover:bg-white/10 transition"
                >
                  {pillar.label}
                  {pillar.isNew && (
                    <span className="ml-0.5 px-1.5 py-px rounded-full bg-rust text-white text-[9px] font-bold tracking-wider uppercase">
                      New
                    </span>
                  )}
                  <ChevronDown className="w-3 h-3 opacity-70 transition-transform group-hover:rotate-180" />
                </Link>

                {/* Dropdown */}
                <div className="absolute top-full left-0 pt-1 invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
                  <div className="w-64 bg-cream rounded-lg border border-tan shadow-xl shadow-navy-ink/30 py-2 text-ink">
                    <Link
                      href={pillar.href}
                      className="block px-4 py-2 text-sm font-display font-bold text-navy-deep hover:bg-parchment transition"
                    >
                      All {pillar.label} →
                    </Link>
                    <div className="border-t border-tan-soft my-1" />
                    {pillar.subs.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        className="block px-4 py-1.5 text-sm text-ink/80 hover:bg-parchment hover:text-navy-deep transition"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ))}

            <Link
              href="/reviews"
              className="px-2.5 xl:px-3 py-2 rounded-md text-[13px] xl:text-sm font-medium text-cream/85 hover:text-white hover:bg-white/10 transition"
            >
              Reviews
            </Link>
            <Link
              href="/#newsletter"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-rust hover:bg-rust-deep text-white text-[13px] xl:text-sm font-semibold transition shadow-md shadow-navy-ink/40"
            >
              <Mail className="w-3.5 h-3.5" />
              Get the Newsletter
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-md text-cream/85 hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-navy-deep px-3 py-3 max-h-[80vh] overflow-y-auto">
          {NAV_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            const expanded = openPillar === pillar.label;
            return (
              <div key={pillar.label} className="mb-1">
                <div className="flex items-center">
                  <Link
                    href={pillar.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex flex-1 items-center gap-3 px-2 py-2.5 rounded-md text-sm font-semibold text-cream hover:bg-white/10 transition"
                  >
                    <Icon className="w-4 h-4 text-tan" />
                    {pillar.label}
                    {pillar.isNew && (
                      <span className="px-1.5 py-px rounded-full bg-rust text-white text-[9px] font-bold tracking-wider uppercase">
                        New
                      </span>
                    )}
                  </Link>
                  <button
                    className="p-2 text-cream/70 hover:text-white"
                    onClick={() => setOpenPillar(expanded ? null : pillar.label)}
                    aria-label={`Expand ${pillar.label}`}
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} />
                  </button>
                </div>
                {expanded && (
                  <div className="ml-9 mb-1 space-y-0.5">
                    {pillar.subs.map((sub) => (
                      <Link
                        key={sub.label}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-2 py-1.5 rounded-md text-sm text-cream/75 hover:bg-white/10 hover:text-white transition"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div className="border-t border-white/10 my-2" />
          <Link
            href="/reviews"
            onClick={() => setMobileOpen(false)}
            className="block px-2 py-2.5 rounded-md text-sm font-semibold text-cream hover:bg-white/10 transition"
          >
            Reviews
          </Link>
          <Link
            href="/blog"
            onClick={() => setMobileOpen(false)}
            className="block px-2 py-2.5 rounded-md text-sm font-semibold text-cream hover:bg-white/10 transition"
          >
            Blog
          </Link>
          <Link
            href="/#newsletter"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-rust text-white text-sm font-semibold"
          >
            <Mail className="w-4 h-4" />
            Get the Newsletter
          </Link>
        </div>
      )}
    </nav>
  );
}
