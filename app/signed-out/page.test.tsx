import { render, screen } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import SignedOutPage from "./page"

const site = vi.hoisted(() => ({ variant: "portal" as "portal" | "incorporation" }))
vi.mock("src/lib/site/currentSite", () => ({ getSiteVariant: async () => site.variant }))

describe("SignedOutPage", () => {
  it("thanks the visitor and links back to portal sign-in", async () => {
    site.variant = "portal"
    render(await SignedOutPage())
    expect(screen.getByText("Thanks for visiting Levine Law.")).toBeTruthy()
    expect(screen.getByRole("link", { name: "Sign in again" }).getAttribute("href")).toBe("/sign-in")
    expect(screen.getByRole("link", { name: "office@levine-law.ca" }).getAttribute("href")).toBe(
      "mailto:office@levine-law.ca"
    )
  })

  it("keeps incorporation visitors on the incorporation sign-in", async () => {
    site.variant = "incorporation"
    render(await SignedOutPage())
    expect(screen.getByRole("link", { name: "Sign in again" }).getAttribute("href")).toBe(
      "/sign-in?service=incorporation"
    )
  })
})
