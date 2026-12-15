import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CalculatorPage from "@/components/CalculatorPage";
import { SLOW_REPLIES } from "@/lib/costCalculators";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: SLOW_REPLIES.title,
  description: SLOW_REPLIES.description,
  path: SLOW_REPLIES.href,
});

export default function SlowRepliesCalculatorPage() {
  return <CalculatorPage calculator={SLOW_REPLIES} />;
}
