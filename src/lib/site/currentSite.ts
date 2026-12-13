import { headers } from "next/headers"

import { type SiteVariant, siteVariantForHost } from "./siteVariant"

/** The site the current request is on (ADR-009). Server components and actions only. */
export async function getSiteVariant(): Promise<SiteVariant> {
  return siteVariantForHost((await headers()).get("host"))
}
