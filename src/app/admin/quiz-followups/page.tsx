import type { Metadata } from "next";
import { cookies } from "next/headers";
import { ADMIN_COOKIE, adminConfigured, cookieValid, listPending } from "@/lib/quizAdmin";
import { getResend } from "@/lib/quizServer";
import { FOLLOW_UP_COPY } from "@/lib/quizFollowUp";

// Private page for Bertram: who is waiting for the one follow-up email, and a
// Remove button for anyone who replied. Not indexed, not in the sitemap.
export const metadata: Metadata = {
  title: "Quiz follow-ups",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

type Search = Promise<Record<string, string | string[] | undefined>>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("en-CA", { timeZone: "America/Toronto", dateStyle: "medium", timeStyle: "short" }) + " ET";

const ERRORS: Record<string, string> = {
  token: "That token did not match.",
  slow: "Too many tries. Wait a few minutes.",
  auth: "Please sign in again.",
  remove: "Resend would not remove that person. Try again.",
  resend: "Resend is not configured.",
  config: "This page is not set up yet (QUIZ_ADMIN_TOKEN is missing).",
  bad: "That request did not work.",
};

export default async function QuizFollowupsPage({ searchParams }: { searchParams: Search }) {
  const params = await searchParams;
  const error = ERRORS[one(params.error)] ?? "";
  const removed = one(params.removed);
  const wrap = "mx-auto max-w-3xl px-4 py-12 text-ink";
  const btn = "rounded-md border-2 border-navy-deep px-4 py-2 font-semibold text-navy-deep hover:bg-mist";

  if (!adminConfigured()) {
    return <main className={wrap}><h1 className="text-2xl font-bold">Quiz follow-ups</h1><p className="mt-4">This page is not set up yet.</p></main>;
  }

  const jar = await cookies();
  if (!cookieValid(jar.get(ADMIN_COOKIE)?.value)) {
    return (
      <main className={wrap}>
        <h1 className="text-2xl font-bold">Quiz follow-ups</h1>
        {error && <p role="alert" className="mt-4 font-semibold text-rust-deep">{error}</p>}
        <form method="post" action="/api/admin/quiz-followups" className="mt-6 flex flex-col gap-3 max-w-sm">
          <input type="hidden" name="action" value="login" />
          <label htmlFor="token" className="font-semibold">Admin token</label>
          <input id="token" name="token" type="password" autoComplete="off" required className="rounded-md border border-navy/40 px-3 py-2" />
          <button type="submit" className={btn}>Sign in</button>
        </form>
      </main>
    );
  }

  const resend = getResend();
  const list = resend ? await listPending(resend) : ({ ok: false, error: "RESEND_API_KEY is not configured." } as const);

  return (
    <main className={wrap}>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold">Quiz follow-ups</h1>
        <form method="post" action="/api/admin/quiz-followups">
          <input type="hidden" name="action" value="logout" />
          <button type="submit" className={btn}>Sign out</button>
        </form>
      </div>
      <p className="mt-3 text-ink-soft">
        People who asked for the prompt pack and are waiting for the one follow-up email, which goes out at 9 AM ET, 3 days
        after they signed up. Remove anyone who has replied. A removed person is taken off the list and never gets the
        follow-up.{FOLLOW_UP_COPY ? "" : " (The follow-up copy is currently held, so nothing sends.)"}
      </p>
      {removed && <p role="status" className="mt-4 font-semibold text-navy-deep">Removed {removed}. They will not get the follow-up.</p>}
      {error && <p role="alert" className="mt-4 font-semibold text-rust-deep">{error}</p>}
      {!list.ok ? (
        <p role="alert" className="mt-6 font-semibold text-rust-deep">{list.error}</p>
      ) : list.items.length === 0 ? (
        <p className="mt-6">Nobody is waiting for a follow-up right now.</p>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-navy/30">
                <th className="py-2 pr-3">Email</th>
                <th className="py-2 pr-3">Signed up</th>
                <th className="py-2 pr-3">Follow-up</th>
                <th className="py-2 pr-3">Status</th>
                <th className="py-2" />
              </tr>
            </thead>
            <tbody>
              {list.items.map((c) => (
                <tr key={c.email} className="border-b border-navy/10">
                  <td className="py-2 pr-3 break-all">{c.email}</td>
                  <td className="py-2 pr-3">{fmt(c.signedUp)}</td>
                  <td className="py-2 pr-3">{fmt(c.followUpAt)}</td>
                  <td className="py-2 pr-3">{c.status}</td>
                  <td className="py-2">
                    <form method="post" action="/api/admin/quiz-followups">
                      <input type="hidden" name="action" value="remove" />
                      <input type="hidden" name="email" value={c.email} />
                      <button type="submit" className={btn}>Remove</button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
