"use client";

import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CTA_BUTTON_CLASS } from "@/lib/ctaButton";
import { BOOKING_PAGE_URL } from "@/lib/booking";

// On phones the header's Book a conversation button sits behind the menu
// toggle, so this keeps one visible at the bottom of the screen. Hidden
// from md up (the header shows it) and on the contact page itself, which
// already shows the booking calendar. Opens the booking page in a new tab.
export default function MobileBookBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer */}
      <div className="h-[4.5rem] md:hidden" aria-hidden="true" />
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <a
          href={BOOKING_PAGE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="book-a-conversation"
          className={`${CTA_BUTTON_CLASS} w-full px-4 py-3 text-sm`}
        >
          Book a conversation
          <ArrowRight className="w-4 h-4 shrink-0 text-rust" />
        </a>
      </div>
    </>
  );
}
