import type { Metadata } from "next"
import Link from "next/link"

import { brandButton } from "src/components/brand/Brand"
import { AuthSplit } from "src/components/portal/AuthSplit"
import { getSiteVariant } from "src/lib/site/currentSite"
import { INCORPORATION_SERVICE_SLUG } from "src/lib/site/siteVariant"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Signed out — Levine Law",
  description: "You are signed out of Levine Law.",
}

/**
 * Where signing out lands, on whichever site the visitor was on (ML1 2026-12-13: "do we not
 * have a thank you page?", "yes"). Wording is a draft for ML1.
 */
export default async function SignedOutPage() {
  const incorporation = (await getSiteVariant()) === "incorporation"
  const signInHref = incorporation ? `/sign-in?service=${INCORPORATION_SERVICE_SLUG}` : "/sign-in"

  return (
    <AuthSplit
      eyebrow={incorporation ? "Incorporation" : "Levine Law"}
      title="Thanks for visiting Levine Law."
      intro="You're signed out. Your requests and details are saved; sign in again at any time to pick up where you left off."
      cardTitle="Signed out"
      footer={
        <p>
          Questions? Email{" "}
          <a
            href="mailto:office@levine-law.ca"
            className="text-brand-blue font-semibold underline-offset-4 hover:underline"
          >
            office@levine-law.ca
          </a>{" "}
          or{" "}
          <a
            href="mailto:matthew@levinelegal.ca"
            className="text-brand-blue font-semibold underline-offset-4 hover:underline"
          >
            matthew@levinelegal.ca
          </a>
        </p>
      }
    >
      <p className="text-sm leading-6 text-stone-600">You&apos;re signed out. Thank you for visiting.</p>
      <Link href={signInHref} className={cn(brandButton, "bg-brand-blue hover:bg-brand-navy mt-6 w-full")}>
        Sign in again
      </Link>
    </AuthSplit>
  )
}
