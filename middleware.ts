import { type NextRequest, NextResponse } from "next/server"

import { normalizeRef, REF_COOKIE, REF_COOKIE_MAX_AGE } from "src/lib/intake/attribution"
import { INCORPORATION_SITE_REF, incorporationRedirect, siteVariantForHost } from "src/lib/site/siteVariant"

function rememberRef(request: NextRequest, response: NextResponse, fallback: string | null) {
  if (request.cookies.get(REF_COOKIE)) return
  const ref = normalizeRef(request.nextUrl.searchParams.get("ref")) ?? fallback
  if (!ref) return
  response.cookies.set(REF_COOKIE, ref, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: REF_COOKIE_MAX_AGE,
  })
}

/**
 * Remembers ?ref=<code> so a lead's source survives sign-up. The first source seen wins.
 * On the incorporation site (ADR-009) it also keeps the visitor inside CORP-001 Incorporation,
 * sends client and admin pages to the portal, and records the site as the lead's source when
 * no ?ref= code is given.
 */
export function middleware(request: NextRequest) {
  const incorporation = siteVariantForHost(request.headers.get("host")) === "incorporation"

  let response = NextResponse.next()
  if (incorporation) {
    const target = incorporationRedirect(request.nextUrl.pathname, request.nextUrl.searchParams)
    if (target) response = NextResponse.redirect(new URL(target, request.url), 307)
  }

  rememberRef(request, response, incorporation ? INCORPORATION_SITE_REF : null)
  return response
}

export const config = {
  matcher: ["/((?!_next/|api/|corporate/api/|favicon|logos/|team/).*)"],
}
