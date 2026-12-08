"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

// On phones the header's Book a conversation button sits behind the menu
// toggle, so this keeps one visible at the bottom of the screen. Hidden
// from md up (the header shows it) and on the contact page itself.
export default function MobileBookBar() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer */}
      <div className="h-[4.5rem] md:hidden" aria-hidden="true" />
      <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-line bg-paper/95 backdrop-blur px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
        <Link
          href="/contact"
          data-cta="book-a-conversation"
          className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-md bg-navy-deep text-white text-sm font-semibold hover:bg-navy transition"
        >
          Book a conversation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </>
  );
}
