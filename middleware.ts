import { type NextRequest, NextResponse } from "next/server"

import { normalizeRef, REF_COOKIE, REF_COOKIE_MAX_AGE } from "src/lib/intake/attribution"
import {
  INCORPORATION_SITE_REF,
  incorporationRedirect,
  incorporationRewrite,
  portalRedirect,
  siteVariantForHost,
} from "src/lib/site/siteVariant"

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
 * On the incorporation site (ADR-009) it serves the public page at / (ML1 2026-12-17). It also keeps the visitor inside CORP-001 Incorporation,
 * sends client and admin pages to the portal, and records the site as the lead's source when
 * no ?ref= code is given. On the portal it sends new incorporation leads to the incorporation
 * site (ML1 2026-12-13).
 */
export function middleware(request: NextRequest) {
  const incorporation = siteVariantForHost(request.headers.get("host")) === "incorporation"

  const { pathname, searchParams } = request.nextUrl
  const target = incorporation ? incorporationRedirect(pathname, searchParams) : portalRedirect(pathname, searchParams)
  const page = incorporation ? incorporationRewrite(pathname) : null
  const response = target
    ? NextResponse.redirect(new URL(target, request.url), 307)
    : page
      ? NextResponse.rewrite(new URL(`${page}${request.nextUrl.search}`, request.url))
      : NextResponse.next()

  rememberRef(request, response, incorporation ? INCORPORATION_SITE_REF : null)
  return response
}

export const config = {
  matcher: ["/((?!_next/|api/|corporate/api/|favicon|logos/|team/).*)"],
}
