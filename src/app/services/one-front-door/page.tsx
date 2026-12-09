import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TierPage from "@/components/TierPage";
import { ONE_FRONT_DOOR } from "@/lib/tiers";

export const metadata: Metadata = pageMetadata({
  title: "One Front Door: your whole front office, run to your spec",
  description:
    "One Front Door, C$3,300 fixed: everything in The Digital Arm, plus a website maintained by your AI platform, invoice follow-up and supplier email handled.",
  path: "/services/one-front-door",
});

// Anchors from earlier versions of this page, kept so old links still
// land on it.
const LEGACY_ANCHORS = ["ai", "go-to-market", "sales", "procurement-detail", "strategy"];

export default function OneFrontDoorPage() {
  return <TierPage tier={ONE_FRONT_DOOR} showCasl legacyAnchors={LEGACY_ANCHORS} />;
}
