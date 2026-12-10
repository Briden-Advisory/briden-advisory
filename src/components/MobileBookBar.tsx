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
  // button, so the bar steps aside while that button is inside the visible viewport.
  const [heroButtonInView, setHeroButtonInView] = useState(false);
  useEffect(() => {
    setHeroButtonInView(false);
    if (pathname !== "/") return;
    const button = document.getElementById("hero-assessment-button");
    if (!button) return;

    // The headless and mobile browsers can have a layout viewport taller
    // than what is actually on screen, so compare against the visual
    // viewport instead of using IntersectionObserver's default root.
    let frame = 0;
    const check = () => {
      frame = 0;
      const vv = window.visualViewport;
      const visibleTop = vv ? vv.offsetTop : 0;
      const visibleHeight = vv ? vv.height : window.innerHeight;
      const visibleBottom = visibleTop + visibleHeight;
      const rect = button.getBoundingClientRect();
      // At least 15% of the button (or 8px) must be inside the visible area.
      const needed = Math.min(rect.height, Math.max(8, rect.height * 0.15));
      const overlap =
        Math.min(rect.bottom, visibleBottom) - Math.max(rect.top, visibleTop);
      setHeroButtonInView(overlap >= needed);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(check);
    };

    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("resize", schedule);
    window.visualViewport?.addEventListener("scroll", schedule);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("resize", schedule);
      window.visualViewport?.removeEventListener("scroll", schedule);
    };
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
