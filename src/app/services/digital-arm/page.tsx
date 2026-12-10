import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TierPage from "@/components/TierPage";
import { DIGITAL_ARM } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "The Digital Arm: quotes, bookings and follow-ups, done",
  description:
    "The Digital Arm, C$1,999 fixed: everything in Fix a Leak, plus quotes from your own price book, scheduling with reminders, quote follow-up and review requests.",
  path: "/services/digital-arm",
});

export default function DigitalArmPage() {
  return <TierPage tier={DIGITAL_ARM} showCasl />;
}
