import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import CalculatorPage from "@/components/CalculatorPage";
import { ADMIN_TIME } from "@/lib/costCalculators";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: ADMIN_TIME.title,
  description: ADMIN_TIME.description,
  path: ADMIN_TIME.href,
});

export default function AdminTimeCalculatorPage() {
  return <CalculatorPage calculator={ADMIN_TIME} />;
}
