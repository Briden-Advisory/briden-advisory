"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";

// On phones the header's free assessment button sits behind the menu
// toggle, so this keeps one visible at the bottom of the screen. Hidden
// from md up (the header shows it) and on the contact page itself.
// On a tier page, preselect that tier in the contact form.
const OFFER_BY_PATH: Record<string, string> = {
  "/services/fix-a-leak": "fix-a-leak",
  "/services/digital-arm": "digital-arm",
  "/services/one-front-door": "one-front-door",
};

export default function MobileBookBar() {
  const pathname = usePathname();
  // On the home page the hero has its own "Book a free assessment"
  // button, so the bar steps aside while that card is on screen.
  const [heroButtonInView, setHeroButtonInView] = useState(false);
  useEffect(() => {
    setHeroButtonInView(false);
    if (pathname !== "/") return;
    const card = document.getElementById("hero-assessment-button");
    if (!card || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setHeroButtonInView(entry.isIntersecting),
      { threshold: 0.15 },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, [pathname]);
  if (pathname === "/contact") return null;
  const offer = OFFER_BY_PATH[pathname];
  const href = offer ? `/contact?offer=${offer}` : "/contact";

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer */}
      <div className="h-[4.5rem] md:hidden" aria-hidden="true" />
      <div
        aria-hidden={heroButtonInView || undefined}
        inert={heroButtonInView || undefined}
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 transition-transform duration-200 ${heroButtonInView ? "translate-y-full" : "translate-y-0"} border-t border-line bg-paper/95 backdrop-blur px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]`}>
        <Link
          href={href}
          data-cta="book-a-conversation"
          className={`${CTA_BUTTON_CLASS} w-full px-4 py-3 text-sm`}
        >
          Book a conversation
          <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
        </Link>
      </div>
    </>
  );
}
