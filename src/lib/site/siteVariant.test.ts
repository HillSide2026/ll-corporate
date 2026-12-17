import { afterEach, describe, expect, it, vi } from "vitest"

import {
  incorporationRedirect,
  incorporationRewrite,
  listedOnSite,
  portalRedirect,
  siteVariantForHost,
} from "./siteVariant"

const q = (s = "") => new URLSearchParams(s)

afterEach(() => vi.unstubAllEnvs())

describe("siteVariantForHost", () => {
  it("knows the incorporation site by its host, with or without a port", () => {
    expect(siteVariantForHost("incorporation.levine-law.ca")).toBe("incorporation")
    expect(siteVariantForHost("Incorporation.Levine-Law.ca:443")).toBe("incorporation")
  })

  it("treats every other host as the portal", () => {
    expect(siteVariantForHost("portal.levine-law.ca")).toBe("portal")
    expect(siteVariantForHost("localhost:3000")).toBe("portal")
    expect(siteVariantForHost(null)).toBe("portal")
  })

  it("can be forced for local development", () => {
    vi.stubEnv("SITE_VARIANT", "incorporation")
    expect(siteVariantForHost("localhost:3000")).toBe("incorporation")
  })

  it("opens the incorporation site on previews of incorporation branches only", () => {
    vi.stubEnv("VERCEL_GIT_COMMIT_REF", "feat/incorporation-public-page")
    vi.stubEnv("VERCEL_ENV", "production")
    expect(siteVariantForHost("portal.levine-law.ca")).toBe("portal")
    vi.stubEnv("VERCEL_ENV", "preview")
    expect(siteVariantForHost("ll-corporate-abc.vercel.app")).toBe("incorporation")
    vi.stubEnv("VERCEL_GIT_COMMIT_REF", "feat/other")
    expect(siteVariantForHost("ll-corporate-abc.vercel.app")).toBe("portal")
  })

  it("reads extra hosts from INCORPORATION_SITE_HOSTS", () => {
    vi.stubEnv("INCORPORATION_SITE_HOSTS", "incorporation.levine-law.ca, inc-preview.vercel.app")
    expect(siteVariantForHost("inc-preview.vercel.app")).toBe("incorporation")
  })
})

describe("incorporationRedirect", () => {
  it("serves the public page at / and nowhere else (ML1 2026-12-17)", () => {
    expect(incorporationRedirect("/", q())).toBeNull()
    expect(incorporationRewrite("/")).toBe("/incorporation")
    expect(incorporationRewrite("/sign-up")).toBeNull()
    expect(incorporationRedirect("/incorporation", q("ref=x"))).toBe("/?ref=x")
  })

  it("sends client and admin pages to the portal", () => {
    expect(incorporationRedirect("/corporate/app", q())).toBe("https://portal.levine-law.ca/corporate/app")
    expect(incorporationRedirect("/corporate/admin/conflicts", q())).toBe(
      "https://portal.levine-law.ca/corporate/admin/conflicts"
    )
  })

  it("replaces the service choice and the other services with incorporation", () => {
    expect(incorporationRedirect("/intake", q())).toBe("/intake/start/incorporation")
    expect(incorporationRedirect("/intake/catalog", q())).toBe("/intake/start/incorporation")
    expect(incorporationRedirect("/intake/start/corporate-checkup", q())).toBe("/intake/start/incorporation")
    expect(incorporationRedirect("/go/new-shareholder", q("ref=x"))).toBe("/go/incorporation?ref=x")
  })

  it("carries the service through sign-up and sign-in", () => {
    expect(incorporationRedirect("/sign-up", q("email=a@b.ca"))).toBe("/sign-up?email=a%40b.ca&service=incorporation")
    expect(incorporationRedirect("/sign-in", q("service=corporate-checkup"))).toBe("/sign-in?service=incorporation")
    expect(incorporationRedirect("/sign-up", q("service=incorporation"))).toBeNull()
  })

  it("serves the incorporation funnel as asked", () => {
    expect(incorporationRedirect("/go/incorporation", q())).toBeNull()
    expect(incorporationRedirect("/intake/start/incorporation", q())).toBeNull()
    expect(incorporationRedirect("/intake/engagement", q())).toBeNull()
    expect(incorporationRedirect("/terms", q())).toBeNull()
    expect(incorporationRedirect("/auth/after-sign-in", q())).toBeNull()
  })
})

describe("portalRedirect (incorporation off the portal, ML1 2026-12-13)", () => {
  it("sends new incorporation leads to the incorporation site, keeping the query", () => {
    expect(portalRedirect("/go/incorporation", q("ref=abc"))).toBe(
      "https://incorporation.levine-law.ca/go/incorporation?ref=abc"
    )
    expect(portalRedirect("/sign-up", q("service=incorporation"))).toBe(
      "https://incorporation.levine-law.ca/sign-up?service=incorporation"
    )
  })

  it("sends the public incorporation page to the incorporation site", () => {
    expect(portalRedirect("/incorporation", q())).toBe("https://incorporation.levine-law.ca/")
  })

  it("leaves the other services, sign-in and the workspace on the portal", () => {
    expect(portalRedirect("/go/new-shareholder", q())).toBeNull()
    expect(portalRedirect("/sign-up", q("service=new-shareholder"))).toBeNull()
    expect(portalRedirect("/sign-in", q("service=incorporation"))).toBeNull()
    expect(portalRedirect("/intake/start/incorporation", q())).toBeNull()
    expect(portalRedirect("/corporate/app", q())).toBeNull()
    expect(portalRedirect("/", q())).toBeNull()
  })
})

describe("listedOnSite", () => {
  it("lists incorporation only on the incorporation site", () => {
    expect(listedOnSite("portal", "incorporation")).toBe(false)
    expect(listedOnSite("portal", "new-shareholder")).toBe(true)
    expect(listedOnSite("incorporation", "incorporation")).toBe(true)
    expect(listedOnSite("incorporation", "new-shareholder")).toBe(false)
  })
})
