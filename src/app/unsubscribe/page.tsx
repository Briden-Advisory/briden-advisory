import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { normaliseEmail, verifyUnsubscribeToken } from "@/lib/emailCompliance";

// Confirm page for the unsubscribe link in quiz emails. Not in the sitemap
// and not indexed.
export const metadata: Metadata = {
  title: "Unsubscribe | Briden Advisory",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

export default async function UnsubscribePage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const done = one(params.done) === "1";
  const failed = one(params.error) === "1";
  const e = normaliseEmail(one(params.e));
  const t = one(params.t);
  const valid = !done && e !== "" && verifyUnsubscribeToken(e, t);

  let heading: string;
  let body: React.ReactNode;
  if (done) {
    heading = "You are unsubscribed.";
    body = <p>You will not get any more email from Briden Advisory. Sorry to see you go.</p>;
  } else if (valid) {
    heading = "Unsubscribe from Briden Advisory email?";
    body = (
      <>
        <p>
          This stops all email from us to <strong className="text-navy-ink">{e}</strong>, including the one follow-up
          to your quiz results.
        </p>
        {failed && (
          <p role="alert" className="mt-3 text-rust-deep font-semibold">
            That did not go through. Please try once more.
          </p>
        )}
        <form method="post" action="/api/unsubscribe" className="mt-6">
          <input type="hidden" name="e" value={e} />
          <input type="hidden" name="t" value={t} />
          <input type="hidden" name="source" value="page" />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-md border-2 border-navy-deep px-5 py-3 font-semibold text-navy-deep transition hover:bg-mist focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-navy/40"
          >
            Unsubscribe
          </button>
        </form>
      </>
    );
  } else {
    heading = "This unsubscribe link did not work.";
    body = (
      <p>
        The link may have been cut short by your mail app. Please use the unsubscribe link in the email again. If
        it still does not work, send us a note through the{" "}
        <Link href="/contact" className="font-semibold text-navy-deep border-b border-navy/40 hover:border-navy">
          contact page
        </Link>{" "}
        and we will remove your address.
      </p>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />
      <main>
        <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-ink-soft leading-relaxed">
          <h1 className="font-display text-3xl sm:text-4xl font-bold leading-[1.1] text-navy-ink">{heading}</h1>
          <div className="mt-5 text-lg">{body}</div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
