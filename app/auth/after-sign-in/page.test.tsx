import { redirect } from "next/navigation"
import { beforeEach, describe, expect, it, vi } from "vitest"

import { getPortalSession, type PortalSession } from "src/lib/auth/session"
import { getSiteVariant } from "src/lib/site/currentSite"

import AfterSignInPage from "./page"

vi.mock("next/navigation", () => ({
  redirect: vi.fn((path: string) => {
    throw new Error(`redirect:${path}`)
  }),
}))

vi.mock("src/lib/auth/session", () => ({
  getPortalSession: vi.fn(),
  isClientPortalSession: (session: PortalSession) => session.identity.role === "client",
  isTeammatePortalSession: (session: PortalSession) => session.identity.role === "teammate",
  isWorkspacePortalSession: (session: PortalSession) =>
    session.identity.role === "client" || session.identity.role === "teammate",
}))

vi.mock("src/lib/site/currentSite", () => ({
  getSiteVariant: vi.fn(),
}))

const clientSession: PortalSession = {
  identity: {
    subject: "client-1",
    displayName: "Client User",
    email: "client@example.com",
    role: "client",
  },
}

const prospectSession: PortalSession = {
  identity: {
    subject: "prospect-1",
    displayName: "Prospect User",
    email: "prospect@example.com",
    role: "prospect",
  },
}

describe("AfterSignInPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(getSiteVariant).mockResolvedValue("portal")
  })

  it("redirects clients to the portal workspace", async () => {
    vi.mocked(getPortalSession).mockResolvedValue(clientSession)

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:/corporate/app")
    expect(redirect).toHaveBeenCalledWith("/corporate/app")
  })

  it("redirects client teammates to the portal workspace", async () => {
    vi.mocked(getPortalSession).mockResolvedValue({
      identity: { ...clientSession.identity, subject: "teammate-1", role: "teammate" },
    })

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:/corporate/app")
    expect(redirect).toHaveBeenCalledWith("/corporate/app")
  })

  it("redirects non-client users to intake", async () => {
    vi.mocked(getPortalSession).mockResolvedValue(prospectSession)

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:/intake")
    expect(redirect).toHaveBeenCalledWith("/intake")
  })

  it("sends a lead who arrived by a service entry link to that service", async () => {
    vi.mocked(getPortalSession).mockResolvedValue(prospectSession)

    await expect(AfterSignInPage({ searchParams: Promise.resolve({ service: "letter-of-intent" }) })).rejects.toThrow(
      "redirect:/intake/start/letter-of-intent"
    )
  })

  it("on the incorporation site, sends a lead to incorporation (ADR-009)", async () => {
    vi.mocked(getSiteVariant).mockResolvedValue("incorporation")
    vi.mocked(getPortalSession).mockResolvedValue(prospectSession)

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:/intake/start/incorporation")
  })

  it("on the incorporation site, sends a client to the portal (ADR-009)", async () => {
    vi.mocked(getSiteVariant).mockResolvedValue("incorporation")
    vi.mocked(getPortalSession).mockResolvedValue(clientSession)

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:https://portal.levine-law.ca/corporate/app")
  })

  it("redirects unauthenticated users to sign-in", async () => {
    vi.mocked(getPortalSession).mockResolvedValue(null)

    await expect(AfterSignInPage({})).rejects.toThrow("redirect:/sign-in")
    expect(redirect).toHaveBeenCalledWith("/sign-in")
  })
})
