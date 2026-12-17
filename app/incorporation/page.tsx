import type { Metadata } from "next"

import { IncorporationLanding } from "src/components/site/IncorporationLanding"

export const metadata: Metadata = {
  title: { absolute: "Incorporate in Ontario or federally | Levine Law" },
  description:
    "Ontario and federal incorporation by Levine Law for a fixed fee of $1,200 plus HST, with government filing fees, share structure and minute book included.",
  alternates: { canonical: "https://incorporation.levine-law.ca/" },
}

/** Served at / on the incorporation site (middleware rewrite); the portal sends it there. */
export default function IncorporationPage() {
  return <IncorporationLanding />
}
