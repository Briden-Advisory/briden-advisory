import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Trust & Safety — The Carry Collective",
  description:
    "How The Carry Collective reviews gear: independent testing, no paid placements, full affiliate disclosure, and a corrections policy.",
  alternates: { canonical: "https://jointhecarry.com/trust-safety" },
};

export default function TrustSafetyPage() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <h1 className="font-display text-3xl sm:text-4xl font-bold mb-6 text-navy-ink">
          Trust &amp; Safety
        </h1>
        <div className="prose prose-lg max-w-none space-y-4 text-ink/80 prose-headings:font-display prose-headings:text-navy-ink prose-a:text-rust-deep">
          <p>
            The Carry Collective is a publication, not a store and not a
            marketplace. We don&apos;t sell gear, hold your payment details,
            or run user accounts. Our job is to give you reviews and guides
            you can trust — here is how we work.
          </p>
          <h2>Independent reviews</h2>
          <p>
            Scores are earned, not bought. Brands cannot pay for coverage,
            placement, or a better rating. If a product was provided for
            review, the article says so.
          </p>
          <h2>Affiliate disclosure</h2>
          <p>
            Some outbound links are affiliate links: if you buy through one,
            we may earn a commission from the retailer at no extra cost to
            you. Articles containing affiliate links carry a disclosure
            notice at the top. Commissions never influence rankings or
            scores.
          </p>
          <h2>Purchases happen at the retailer</h2>
          <p>
            When you click through to buy, you are on the retailer&apos;s
            site and their terms, pricing, shipping, and returns apply. Check
            the final price and specifications there before you buy — prices
            in our guides can drift after publication.
          </p>
          <h2>Gear safety</h2>
          <p>
            Some gear we cover — knives, multi-tools, and similar items — is
            subject to local laws and carrier rules. It is your
            responsibility to know and follow the regulations where you live
            and travel.
          </p>
          <h2>Corrections</h2>
          <p>
            If we get something wrong, we want to fix it. Send corrections to{" "}
            <a href="mailto:support@jointhecarry.com">
              support@jointhecarry.com
            </a>{" "}
            and we will update the article.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
