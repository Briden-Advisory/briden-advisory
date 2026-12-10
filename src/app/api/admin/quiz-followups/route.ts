// /api/admin/quiz-followups: protected by QUIZ_ADMIN_TOKEN.
//   GET  (Authorization: Bearer <token>) -> JSON list of pending follow-ups.
//   POST (form, used by /admin/quiz-followups):
//     action=login  token=...  -> sets the admin cookie
//     action=logout            -> clears it
//     action=remove email=...  -> removes the contact from the follow-up
import { NextRequest, NextResponse } from "next/server";
import { ADMIN_COOKIE, adminConfigured, bearerValid, checkToken, cookieValid, cookieValue, listPending, removeFromFollowUp } from "@/lib/quizAdmin";
import { clientIp, getResend, rateLimited } from "@/lib/quizServer";

export const dynamic = "force-dynamic";

const PAGE = "/admin/quiz-followups";

function back(request: NextRequest, params: Record<string, string> = {}) {
  const url = new URL(PAGE, request.nextUrl.origin);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
  return NextResponse.redirect(url, 303);
}

const noStore = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" };

export async function GET(request: NextRequest) {
  if (!adminConfigured()) return NextResponse.json({ error: "Not configured." }, { status: 503, headers: noStore });
  if (rateLimited(`admin-get:${clientIp(request.headers)}`, 30, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429, headers: noStore });
  }
  const ok = bearerValid(request.headers.get("authorization")) || cookieValid(request.cookies.get(ADMIN_COOKIE)?.value);
  if (!ok) return NextResponse.json({ error: "Unauthorized." }, { status: 401, headers: noStore });
  const resend = getResend();
  if (!resend) return NextResponse.json({ error: "RESEND_API_KEY is not configured." }, { status: 503, headers: noStore });
  const list = await listPending(resend);
  if (!list.ok) return NextResponse.json({ error: list.error }, { status: 502, headers: noStore });
  return NextResponse.json({ pending: list.items }, { headers: noStore });
}

export async function POST(request: NextRequest) {
  if (!adminConfigured()) return back(request, { error: "config" });
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return back(request, { error: "bad" });
  }
  const action = String(form.get("action") ?? "");

  if (action === "login") {
    if (rateLimited(`admin-login:${clientIp(request.headers)}`, 8, 10 * 60 * 1000)) return back(request, { error: "slow" });
    if (!checkToken(String(form.get("token") ?? ""))) return back(request, { error: "token" });
    const res = back(request);
    res.cookies.set(ADMIN_COOKIE, cookieValue() ?? "", {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  }

  if (action === "logout") {
    const res = back(request);
    res.cookies.delete(ADMIN_COOKIE);
    return res;
  }

  if (!cookieValid(request.cookies.get(ADMIN_COOKIE)?.value)) return back(request, { error: "auth" });

  if (action === "remove") {
    const resend = getResend();
    if (!resend) return back(request, { error: "resend" });
    const removed = await removeFromFollowUp(resend, String(form.get("email") ?? ""));
    return removed.ok ? back(request, { removed: String(form.get("email") ?? "") }) : back(request, { error: "remove" });
  }
  return back(request, { error: "bad" });
}
