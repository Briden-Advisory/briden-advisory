import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CalculatorPage from "@/components/CalculatorPage";
import { MISSED_CALLS } from "@/lib/costCalculators";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: MISSED_CALLS.title,
  description: MISSED_CALLS.description,
  path: MISSED_CALLS.href,
});

export default function MissedCallsCalculatorPage() {
  return <CalculatorPage calculator={MISSED_CALLS} />;
}
