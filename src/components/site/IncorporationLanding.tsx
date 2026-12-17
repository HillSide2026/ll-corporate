import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronDown } from "lucide-react"

import { brandButton, brandCard, Eyebrow, NavyPanel } from "src/components/brand/Brand"
import { lawyers } from "src/lib/portal/team"
import {
  feeIncludes,
  INCORPORATION_FEE,
  incorporationFaqs,
  incorporationSteps,
  reasons,
  testimonials,
} from "src/lib/site/incorporationContent"
import { INCORPORATION_SERVICE_SLUG } from "src/lib/site/siteVariant"
import { cn } from "@/lib/utils"
import { FitCheck } from "./FitCheck"

const column = "mx-auto w-full max-w-5xl px-6"
const heading = "font-display text-3xl font-semibold tracking-tight text-stone-950"
const CONTACT_EMAIL = "office@levine-law.ca"

/**
 * The entry link sends a visitor to sign-up, or a signed-in lead to their request. A plain anchor:
 * it is a redirect that reads the session, so it must not be prefetched.
 */
function StartLink({ className, children }: { className?: string; children: string }) {
  return (
    <a href={`/go/${INCORPORATION_SERVICE_SLUG}`} className={cn(brandButton, className)}>
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  )
}

/** The public page of incorporation.levine-law.ca, seen before sign-up (ML1 2026-12-17). */
export function IncorporationLanding() {
  return (
    <main className="bg-white">
      <header className="border-b border-stone-200">
        <div className={cn(column, "flex items-center justify-between gap-4 py-4")}>
          <Link href="/" aria-label="Levine Law incorporation" className="block shrink-0">
            <Image
              src="/logos/levine-law-logo-horizontal-rounded.png"
              alt="Levine Law"
              width={580}
              height={300}
              priority
              className="h-12 w-auto"
            />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-5 text-sm font-medium text-stone-700 sm:gap-7">
            <a href="#how" className="hover:text-brand-blue hidden sm:block">
              How it works
            </a>
            <a href="#fee" className="hover:text-brand-blue hidden sm:block">
              Fee
            </a>
            <a href="#faqs" className="hover:text-brand-blue hidden sm:block">
              FAQs
            </a>
            <Link href={`/sign-in?service=${INCORPORATION_SERVICE_SLUG}`} className="text-brand-blue font-semibold">
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <NavyPanel bleed>
        <div className="mx-auto grid w-full max-w-[61rem] gap-10 py-6 sm:py-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <Eyebrow tone="dark" rule>
              Incorporation
            </Eyebrow>
            <h1 className="font-display mt-5 text-4xl font-semibold tracking-tight sm:text-5xl">
              Your company, set up properly from day one
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/80">
              Ontario or federal incorporation by a law firm. A lawyer approves your filing, your shares are issued and
              your minute book is complete, all for one fixed fee.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <StartLink className="text-brand-navy bg-white hover:bg-stone-100">Start your incorporation</StartLink>
              <a href="#fit" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
                Check if it fits your business
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/10 p-7">
            <p className="text-sm font-medium text-white/80">Fixed fee</p>
            <p className="mt-2 flex items-baseline gap-2">
              <span className="font-display text-4xl font-semibold">{INCORPORATION_FEE.amount}</span>
              <span className="text-white/80">{INCORPORATION_FEE.tax}</span>
            </p>
            <p className="mt-3 text-sm leading-6 text-white/80">{INCORPORATION_FEE.note}</p>
          </div>
        </div>
      </NavyPanel>

      <section className="border-b border-stone-200 py-16 sm:py-20">
        <div className={column}>
          <h2 className={cn(heading, "max-w-2xl")}>Filing is the easy part. The records are what you rely on later.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {reasons.map((reason) => (
              <div key={reason.title}>
                <h3 className="text-base font-semibold text-stone-950">{reason.title}</h3>
                <p className="mt-2 text-[15px] leading-7 text-stone-600">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-6 py-16 sm:py-20">
        <div className={column}>
          <h2 className={heading}>How it works</h2>
          <ol className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-6">
            {incorporationSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 lg:block">
                <span className="border-brand-blue text-brand-blue flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-semibold">
                  {index + 1}
                </span>
                <div className="lg:mt-4">
                  <p className="text-sm font-semibold text-stone-950">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-stone-600">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="fee" className="scroll-mt-6 border-y border-stone-200 bg-stone-50 py-16 sm:py-20">
        <div className={cn(column, "grid gap-10 lg:grid-cols-[1fr_1.4fr]")}>
          <div>
            <h2 className={heading}>One fixed fee</h2>
            <p className="mt-5 flex items-baseline gap-2 text-stone-950">
              <span className="font-display text-4xl font-semibold">{INCORPORATION_FEE.amount}</span>
              <span className="text-stone-600">{INCORPORATION_FEE.tax}</span>
            </p>
            <div className="mt-4 space-y-3 text-[15px] leading-7 text-stone-600">
              <p>{INCORPORATION_FEE.note}</p>
              <p>{INCORPORATION_FEE.instalment}</p>
              <p>{INCORPORATION_FEE.exception}</p>
            </div>
          </div>
          <div className={cn(brandCard, "p-7 sm:p-8")}>
            <h3 className="text-base font-semibold text-stone-950">What the fee covers</h3>
            <ul className="mt-5 space-y-3">
              {feeIncludes.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-stone-700">
                  <Check className="text-brand-blue mt-1 size-4 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="fit" className="scroll-mt-6 py-16 sm:py-20">
        <div className={cn(column, "max-w-4xl")}>
          <h2 className={heading}>Can you start online?</h2>
          <p className="mt-3 mb-8 text-base leading-7 text-stone-600">
            Five quick questions. They tell you how to begin.
          </p>
          <FitCheck startHref={`/go/${INCORPORATION_SERVICE_SLUG}`} contactEmail={CONTACT_EMAIL} />
        </div>
      </section>

      <section className="border-y border-stone-200 bg-stone-50 py-16 sm:py-20">
        <div className={cn(column, "text-center")}>
          <h2 className={heading}>Our lawyers</h2>
          <ul className="mt-10 flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-20">
            {lawyers.map((lawyer) => (
              <li key={lawyer.name} className="flex flex-col items-center">
                <Image
                  src={lawyer.photo}
                  alt={lawyer.name}
                  width={160}
                  height={160}
                  className="ring-brand-blue size-36 rounded-full object-cover ring-4"
                />
                <p className="font-display mt-5 text-xl font-semibold text-stone-950">{lawyer.name}</p>
                <p className="mt-1 text-sm text-stone-600">{lawyer.title}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-xs text-stone-500">Licensed by the Law Society of Ontario</p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className={column}>
          <h2 className={cn(heading, "text-center")}>What clients say about working with Matthew</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <figure key={item.from} className={cn(brandCard, "flex flex-col p-7")}>
                <blockquote className="text-[15px] leading-7 text-stone-700">“{item.quote}”</blockquote>
                <figcaption className="mt-auto pt-5 text-sm font-medium text-stone-950">{item.from}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="faqs" className="scroll-mt-6 border-t border-stone-200 py-16 sm:py-20">
        <div className={column}>
          <h2 className={cn(heading, "text-center")}>FAQs</h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {incorporationFaqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border border-stone-200 bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-base font-medium text-stone-900 [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    className="size-5 shrink-0 text-stone-500 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="px-6 pb-5 text-[15px] leading-7 text-stone-600">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <StartLink className="bg-brand-blue hover:bg-brand-navy">Start your incorporation</StartLink>
            <p className="max-w-xl text-xs leading-5 text-stone-500">
              This page is general information, not legal advice.
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
