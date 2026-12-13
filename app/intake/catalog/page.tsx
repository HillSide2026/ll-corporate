import type { Metadata } from "next"

import { IntakeShell } from "src/components/intake/IntakeShell"
import { LeadWelcome } from "src/components/intake/LeadWelcome"
import { getPortalSession } from "src/lib/auth/session"
import { leadServices } from "src/lib/services/leadServices"
import { getSiteVariant } from "src/lib/site/currentSite"
import { listedOnSite } from "src/lib/site/siteVariant"

export const metadata: Metadata = { title: "Welcome" }

export default async function CatalogPage() {
  const session = await getPortalSession()
  const firstName = session?.identity.displayName?.trim().split(/\s+/)[0]
  const variant = await getSiteVariant()
  const services = leadServices.filter((s) => listedOnSite(variant, s.slug))

  return (
    <IntakeShell active="browse" wide showProgress={false} bleed>
      <LeadWelcome firstName={firstName} services={services} />
    </IntakeShell>
  )
}
