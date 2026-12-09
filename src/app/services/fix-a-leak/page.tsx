import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TierPage from "@/components/TierPage";
import { FIX_A_LEAK } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "Fix a Leak: your inbox and calendar, handled",
  description:
    "Fix a Leak, C$1,000 fixed: your own AI assistant, set up on your platform of choice, trained on your business and connected to your email and calendar.",
  path: "/services/fix-a-leak",
});

// Anchors of the job cards on the earlier version of this page, kept so
// old links still land on it.
const LEGACY_ANCHORS = [
  "missed-call-text-back",
  "after-hours-phone-answering",
  "booking-without-the-phone-tag",
  "quotes-and-invoices-done-faster",
  "follow-up-for-quotes-that-went-quiet",
  "bring-back-past-customers",
  "straight-advice-on-which-ai-tools-fit",
  "get-your-team-actually-using-it",
];

export default function FixALeakPage() {
  return <TierPage tier={FIX_A_LEAK} legacyAnchors={LEGACY_ANCHORS} />;
}
