import type { Metadata } from "next"
import Link from "next/link"

import { AuthSplit } from "src/components/portal/AuthSplit"
import { SignUpForm } from "src/components/SignUpForm"
import { findLeadService } from "src/lib/services/leadServices"
import { getSiteVariant } from "src/lib/site/currentSite"

export const metadata: Metadata = {
  title: "Create account | Levine Law",
}

type PageProps = { searchParams?: Promise<Record<string, string | string[] | undefined>> }

function param(params: Record<string, string | string[] | undefined> | undefined, key: string): string | undefined {
  const value = params?.[key]
  return typeof value === "string" ? value.slice(0, 200) : undefined
}

/** Arriving by a service entry link (/go/<service>) carries the service, name and email. */
export default async function SignUpPage({ searchParams }: PageProps) {
  const params = await searchParams
  const service = findLeadService(param(params, "service"))
  // ADR-009: the incorporation site speaks only about incorporation (draft wording, for ML1)
  const incorporation = (await getSiteVariant()) === "incorporation"

  return (
    <AuthSplit
      eyebrow={incorporation ? "Incorporation" : undefined}
      title={incorporation ? "Incorporate your company" : "Create your account"}
      intro={
        incorporation
          ? "Ontario and federal incorporation, with a share structure from our standard classes and a complete minute book at incorporation."
          : undefined
      }
      points={
        incorporation
          ? [
              "Fixed fee, set out in the engagement letter",
              "Ontario (OBCA) or federal (CBCA)",
              "Lawyer-approved filing",
            ]
          : ["Flat-fee corporate work", "For founders and entrepreneurs across Ontario", "Handled by real lawyers"]
      }
      cardTitle="Your details"
      introOnPhones={incorporation}
      homeHref={incorporation ? "/" : undefined}
      footer={
        <p>
          {incorporation ? null : <>Already have an account? </>}
          <Link
            href={service ? `/sign-in?service=${service.slug}` : "/sign-in"}
            className="text-brand-blue font-semibold underline-offset-4 hover:underline"
          >
            {incorporation ? "Account sign-in" : "Sign in"}
          </Link>
        </p>
      }
    >
      <SignUpForm
        service={service ? { slug: service.slug, title: service.title } : undefined}
        defaultName={param(params, "name")}
        defaultEmail={param(params, "email")}
      />
    </AuthSplit>
  )
}
