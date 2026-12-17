/**
 * Which site a visitor is on (ADR-009, ML1 2026-12-13). The incorporation site at
 * incorporation.levine-law.ca runs on this app as a second domain: same codebase, Vercel project
 * and database as portal.levine-law.ca. On it, leads go straight into CORP-001 Incorporation,
 * the other services and the client pages are hidden, and clients are sent to the portal.
 *
 * Kept free of server-only imports so middleware can use it.
 */
export type SiteVariant = "portal" | "incorporation"

/** The one service the incorporation site offers (leadServices slug for CORP-001). */
export const INCORPORATION_SERVICE_SLUG = "incorporation"

/** Lead source recorded for leads who arrive on the incorporation site with no ?ref= code. */
export const INCORPORATION_SITE_REF = "incorporation-site"

/** Where clients and admins are sent from the incorporation site. */
export const PORTAL_ORIGIN = "https://portal.levine-law.ca"

/** Where new incorporation leads are sent from the portal (ML1 2026-12-13). */
export const INCORPORATION_ORIGIN = "https://incorporation.levine-law.ca"

const DEFAULT_INCORPORATION_HOSTS = ["incorporation.levine-law.ca"]

function incorporationHosts(): string[] {
  const configured = (process.env.INCORPORATION_SITE_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean)
  return configured.length ? configured : DEFAULT_INCORPORATION_HOSTS
}

/** Host header without port, lower-cased. */
export function normalizeHost(host: string | null | undefined): string {
  return String(host ?? "")
    .trim()
    .toLowerCase()
    .replace(/:\d+$/, "")
}

/**
 * The site for a host. SITE_VARIANT=incorporation forces the incorporation site, for local
 * development and for testing on a preview URL.
 */
export function siteVariantForHost(host: string | null | undefined): SiteVariant {
  if (process.env.SITE_VARIANT === "incorporation") return "incorporation"
  // Preview links of incorporation branches open the incorporation site, never production
  if (process.env.VERCEL_ENV === "preview" && process.env.VERCEL_GIT_COMMIT_REF?.includes("incorporation"))
    return "incorporation"
  return incorporationHosts().includes(normalizeHost(host)) ? "incorporation" : "portal"
}

/** The public page's own route. On the incorporation site it is served at / (ML1 2026-12-17). */
export const INCORPORATION_PAGE = "/incorporation"

/** The route to serve for an address on the incorporation site, or null to serve it as asked. */
export function incorporationRewrite(pathname: string): string | null {
  return pathname === "/" ? INCORPORATION_PAGE : null
}

/** Paths on the incorporation site that belong to the client portal (workspace and admin). */
export function isPortalOnlyPath(pathname: string): boolean {
  return (
    pathname === "/corporate" ||
    pathname.startsWith("/corporate/") ||
    pathname === "/app" ||
    pathname.startsWith("/app/")
  )
}

/**
 * Where a request on the incorporation site should go instead, or null to serve it as asked.
 * Returns a path (same site) or an absolute URL (the portal).
 */
export function incorporationRedirect(pathname: string, search: URLSearchParams): string | null {
  const slug = INCORPORATION_SERVICE_SLUG
  const query = search.toString()
  const withQuery = (path: string) => (query ? `${path}?${query}` : path)

  // The public page is served at / (incorporationRewrite), so it has one address
  if (pathname === INCORPORATION_PAGE) return withQuery("/")

  // Clients and admins use the portal
  if (isPortalOnlyPath(pathname)) return `${PORTAL_ORIGIN}${withQuery(pathname)}`

  // No service choice: the catalog and the other services lead to incorporation
  if (pathname === "/intake" || pathname === "/intake/catalog") return `/intake/start/${slug}`
  const service = /^\/(go|intake\/start|intake\/questionnaire)\/([^/]+)\/?$/.exec(pathname)
  if (service && service[2] !== slug) return withQuery(`/${service[1]}/${slug}`)

  // Sign-up and sign-in carry the service, so the lead lands on it afterwards
  if ((pathname === "/sign-up" || pathname === "/sign-in") && search.get("service") !== slug) {
    const next = new URLSearchParams(search)
    next.set("service", slug)
    return `${pathname}?${next.toString()}`
  }

  return null
}

/**
 * Where a request on the portal should go instead, or null to serve it as asked. Incorporation
 * is off the portal now the incorporation site is finished (ML1 2026-12-13: "removing
 * incorporation from the portal once the site is finished. pls proceed"): new incorporation
 * leads are sent to the incorporation site. A lead who already has an incorporation request on
 * the portal keeps it there; the conflict check page handles that case.
 */
export function portalRedirect(pathname: string, search: URLSearchParams): string | null {
  const slug = INCORPORATION_SERVICE_SLUG
  const query = search.toString()
  const withQuery = (path: string) => (query ? `${path}?${query}` : path)

  if (pathname === INCORPORATION_PAGE) return `${INCORPORATION_ORIGIN}${withQuery("/")}`
  if (pathname === `/go/${slug}` || pathname === `/go/${slug}/`)
    return `${INCORPORATION_ORIGIN}${withQuery(`/go/${slug}`)}`
  if (pathname === "/sign-up" && search.get("service") === slug)
    return `${INCORPORATION_ORIGIN}${withQuery("/sign-up")}`

  return null
}

/** Services listed on a site: the portal no longer lists incorporation (ML1 2026-12-13). */
export function listedOnSite(variant: SiteVariant, serviceSlug: string): boolean {
  return variant === "incorporation"
    ? serviceSlug === INCORPORATION_SERVICE_SLUG
    : serviceSlug !== INCORPORATION_SERVICE_SLUG
}
