import WaitlistForm from "@/components/WaitlistForm";
import { Mail } from "lucide-react";

/**
 * The one signup on the site: a plain email newsletter.
 * No account, no profile — just the field notes by email.
 */
export default function NewsletterBand({
  heading = "Get the Field Notes",
  blurb = "New reviews, buyer's guides, and gear picks from The Carry Collective, delivered by email. No account, no spam — unsubscribe any time.",
}: {
  heading?: string;
  blurb?: string;
}) {
  return (
    <section id="newsletter" className="bg-navy-deep text-cream">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rust/20 border border-rust/40 mb-5">
          <Mail className="w-6 h-6 text-rust" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold mb-3">{heading}</h2>
        <p className="text-cream/70 mb-8 max-w-lg mx-auto leading-relaxed">{blurb}</p>
        <WaitlistForm
          signupType="general"
          source="newsletter-band"
          className="max-w-md mx-auto"
          buttonText="Subscribe"
          variant="hero"
        />
      </div>
    </section>
  );
}
