import { NextResponse, type NextRequest } from "next/server";

/**
 * Site gate for the Vintop demo (Yourwebjourney).
 *
 * When SITE_BLOCKED=1, every visitor is shown /blocked (the "preview paused"
 * screen) instead of the real site. The developer can still preview the real
 * site by visiting any URL once with ?preview=<PREVIEW_KEY> — that sets a
 * cookie that bypasses the gate.
 *
 * In Next.js 16 this file convention is "proxy" (formerly "middleware").
 *
 * ── To RESTORE the site for the client ──────────────────────────────────────
 *   • Host with an env dashboard (e.g. Vercel): set SITE_BLOCKED=0 (or remove
 *     it) and redeploy.
 *   • Self-hosted / git-driven (next start): flip SITE_BLOCKED=1 → 0 in the
 *     committed .env.production file, commit, and redeploy/restart.
 *
 *   Developer preview while blocked:  https://<site>/?preview=<PREVIEW_KEY>
 */

// Secret that unlocks the real site while blocked. Override via env in prod.
const PREVIEW_KEY = process.env.PREVIEW_KEY ?? "vintop-ywj-2026-unlock";
const PREVIEW_COOKIE = "vwj-preview";

export function proxy(request: NextRequest) {
  const blocked = process.env.SITE_BLOCKED === "1";

  // Site is live — proxy is a pass-through.
  if (!blocked) return NextResponse.next();

  // Developer arriving with the secret link: grant a bypass cookie, then
  // redirect to the same path with the ?preview param stripped.
  if (request.nextUrl.searchParams.get("preview") === PREVIEW_KEY) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("preview");
    const res = NextResponse.redirect(url);
    res.cookies.set(PREVIEW_COOKIE, PREVIEW_KEY, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 90, // 90 days
    });
    return res;
  }

  // Developer with a valid bypass cookie: let them see the real site.
  if (request.cookies.get(PREVIEW_COOKIE)?.value === PREVIEW_KEY) {
    return NextResponse.next();
  }

  // Everyone else: serve the block screen at their current URL.
  const res = NextResponse.rewrite(new URL("/blocked", request.url));
  res.headers.set("x-robots-tag", "noindex");
  return res;
}

export const config = {
  // Run on every route except API routes and build assets.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
