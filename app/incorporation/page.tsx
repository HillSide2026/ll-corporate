import type { Metadata } from "next"

import { IncorporationLanding } from "src/components/site/IncorporationLanding"

export const metadata: Metadata = {
  title: { absolute: "Incorporate in Ontario or federally | Levine Law" },
  description:
    "Ontario and federal incorporation online, handled by a law firm: articles filed, founders' shares issued and a complete minute book, for a fixed fee.",
  alternates: { canonical: "https://incorporation.levine-law.ca/" },
}

/** Served at / on the incorporation site (middleware rewrite); the portal sends it there. */
export default function IncorporationPage() {
  return <IncorporationLanding />
}
