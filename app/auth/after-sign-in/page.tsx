import { redirect } from "next/navigation"

import { getPortalSession, isWorkspacePortalSession } from "src/lib/auth/session"
import { findLeadService } from "src/lib/services/leadServices"
import { getSiteVariant } from "src/lib/site/currentSite"
import { INCORPORATION_SERVICE_SLUG, PORTAL_ORIGIN } from "src/lib/site/siteVariant"

type PageProps = { searchParams?: Promise<Record<string, string | string[] | undefined>> }

export default async function AfterSignInPage({ searchParams }: PageProps) {
  const session = await getPortalSession()

  if (!session) {
    redirect("/sign-in")
  }

  // ADR-009: the incorporation site is for leads; clients use the portal
  const incorporation = (await getSiteVariant()) === "incorporation"

  if (isWorkspacePortalSession(session)) {
    redirect(incorporation ? `${PORTAL_ORIGIN}/corporate/app` : "/corporate/app")
  }

  if (incorporation) redirect(`/intake/start/${INCORPORATION_SERVICE_SLUG}`)

  // A lead who arrived by a service entry link goes straight to that service
  const params = await searchParams
  const service = findLeadService(typeof params?.service === "string" ? params.service : undefined)
  redirect(service ? `/intake/start/${service.slug}` : "/intake")
}
