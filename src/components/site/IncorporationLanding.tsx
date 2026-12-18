import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, ChevronDown } from "lucide-react"

import { brandButton, brandCard, Eyebrow, NavyPanel } from "src/components/brand/Brand"
import { ContentFooter, SELF_FOOTED } from "src/components/brand/PortalFooter"
import { lawyers } from "src/lib/portal/team"
import {
  feeIncludes,
  haveReady,
  heroPoints,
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
const heading = "font-display text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl"
const CONTACT_EMAIL = "office@levine-law.ca"
const START_HREF = `/go/${INCORPORATION_SERVICE_SLUG}`
const SIGN_IN_HREF = `/sign-in?service=${INCORPORATION_SERVICE_SLUG}`

/**
 * The entry link sends a visitor to sign-up, or a signed-in lead to their request. A plain anchor:
 * it is a redirect that reads the session, so it must not be prefetched.
 */
function StartLink({ className, children = "Start your incorporation" }: { className?: string; children?: string }) {
  return (
    <a href={START_HREF} className={cn(brandButton, "bg-brand-blue hover:bg-brand-navy", className)}>
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </a>
  )
}

function SectionHeading({ title, intro, center = true }: { title: string; intro?: string; center?: boolean }) {
  return (
    <div className={cn("max-w-2xl", center && "mx-auto text-center")}>
      <h2 className={heading}>{title}</h2>
      {intro ? <p className="mt-4 text-lg leading-8 text-stone-600">{intro}</p> : null}
    </div>
  )
}

/** The public page of incorporation.levine-law.ca, seen before sign-up (ML1 2026-12-17). */
export function IncorporationLanding() {
  return (
    <main {...SELF_FOOTED} className="bg-white">
      <header className="sticky top-0 z-20 border-b border-stone-200 bg-white/95 backdrop-blur">
        <div className={cn(column, "flex items-center justify-between gap-4 py-3")}>
          <Link href="/" aria-label="Levine Law incorporation" className="block shrink-0">
            <Image
              src="/logos/levine-law-logo-horizontal-rounded.png"
              alt="Levine Law"
              width={580}
              height={300}
              priority
              className="h-11 w-auto"
            />
          </Link>
          <nav aria-label="Main" className="flex items-center gap-5 text-sm font-medium text-stone-700 sm:gap-7">
            <a href="#how" className="hover:text-brand-blue hidden md:block">
              How it works
            </a>
            <a href="#fee" className="hover:text-brand-blue hidden md:block">
              Fee
            </a>
            <a href="#faqs" className="hover:text-brand-blue hidden md:block">
              FAQs
            </a>
            <Link href={SIGN_IN_HREF} className="hover:text-brand-blue font-semibold">
              Sign in
            </Link>
            <a
              href={START_HREF}
              className="bg-brand-blue hover:bg-brand-navy hidden rounded-md px-4 py-2 font-semibold text-white sm:block"
            >
              Start your incorporation
            </a>
          </nav>
        </div>
      </header>

      <NavyPanel bleed>
        <div className="mx-auto w-full max-w-[61rem] py-8 sm:py-14">
          <div className="max-w-2xl">
            <Eyebrow tone="dark" rule>
              Ontario and federal incorporation
            </Eyebrow>
            <h1 className="font-display mt-5 text-4xl leading-tight font-semibold tracking-tight sm:text-6xl">
              A certificate of incorporation is not a finished company.
            </h1>
            <p className="mt-6 text-lg leading-8 text-white/85">
              Shares must be issued, directors and officers appointed, by-laws passed and registers opened. Levine Law
              completes every step at incorporation, so your corporation is ready for your bank, your accountant and
              your first investor.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <StartLink className="text-brand-navy bg-white hover:bg-stone-100" />
              <Link
                href={SIGN_IN_HREF}
                className="text-sm font-semibold text-white/90 underline-offset-4 hover:underline"
              >
                Already a client? Sign in
              </Link>
            </div>
            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/85">
              {heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <Check className="size-4 text-white" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </NavyPanel>

      <section className="py-16 sm:py-24">
        <div className={column}>
          <SectionHeading
            title="What a proper incorporation includes"
            intro="Filing articles creates the corporation. Everything a bank, accountant, investor or buyer will later ask to see comes from the steps that follow. We complete all of them at incorporation."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reasons.map((reason) => (
              <div key={reason.title} className="rounded-2xl bg-stone-50 p-7">
                <h3 className="font-display text-xl font-semibold text-stone-950">{reason.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-stone-600">{reason.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-20 border-y border-stone-200 bg-stone-50 py-16 sm:py-24">
        <div className={column}>
          <SectionHeading
            title="How it works"
            intro="Entirely online, from the first question to the finished minute book."
          />
          <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {incorporationSteps.map((step, index) => (
              <li key={step.title}>
                <span className="bg-brand-blue flex size-9 items-center justify-center rounded-full text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <p className="mt-4 text-base font-semibold text-stone-950">{step.title}</p>
                <p className="mt-2 text-[15px] leading-7 text-stone-600">{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 text-center">
            <StartLink />
          </div>
        </div>
      </section>

      <section id="fee" className="scroll-mt-20 py-16 sm:py-24">
        <div className={cn(column, "grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:items-start")}>
          <div>
            <h2 className={heading}>One fixed fee</h2>
            <div className="mt-5 space-y-3 text-[15px] leading-7 text-stone-600">
              <p className="text-lg leading-8 text-stone-800">{INCORPORATION_FEE.statement}</p>
              <p>{INCORPORATION_FEE.instalment}</p>
              <p>{INCORPORATION_FEE.exception}</p>
            </div>
          </div>
          <div className={cn(brandCard, "p-7 sm:p-8")}>
            <h3 className="text-base font-semibold text-stone-950">What the service covers</h3>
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

      <section id="fit" className="scroll-mt-20 border-y border-stone-200 bg-stone-50 py-16 sm:py-24">
        <div className={cn(column, "grid gap-10 lg:grid-cols-[1fr_1.4fr]")}>
          <div>
            <h2 className={heading}>Can incorporation be completed online?</h2>
            <p className="mt-4 text-lg leading-8 text-stone-600">
              Most new companies can. Some cases merit a conversation with a lawyer. In particular, an existing
              business, an owner outside Canada, outside investors, or a holding company or trust are all important
              considerations. Questions are below for reference.
            </p>
            <h3 className="mt-10 text-base font-semibold text-stone-950">Information needed</h3>
            <ul className="mt-4 space-y-3">
              {haveReady.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[15px] leading-6 text-stone-700">
                  <Check className="text-brand-blue mt-1 size-4 shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-stone-500">
              Missing items need not hold up the account. The lawyer on the file follows up on anything still open
              before filing.
            </p>
          </div>
          <FitCheck startHref={START_HREF} contactEmail={CONTACT_EMAIL} />
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className={column}>
          <SectionHeading title="Your lawyers" />
          <ul className="mt-12 flex flex-col items-center justify-center gap-10 sm:flex-row sm:gap-20">
            {lawyers.map((lawyer) => (
              <li key={lawyer.name} className="flex flex-col items-center text-center">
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
          <p className="mt-8 text-center text-xs text-stone-500">Licensed by the Law Society of Ontario</p>

          <h2 className={cn(heading, "mt-20 text-center")}>What clients say about working with Levine Law</h2>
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

      <section id="faqs" className="scroll-mt-20 border-t border-stone-200 bg-stone-50 py-16 sm:py-24">
        <div className={column}>
          <SectionHeading title="Frequently Asked Questions" />
          <div className="mx-auto mt-10 max-w-3xl space-y-3">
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
          <p className="mt-8 text-center text-sm text-stone-600">
            Other questions:{" "}
            <a href={`mailto:${CONTACT_EMAIL}?subject=Incorporation`} className="text-brand-blue font-semibold">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </section>

      <NavyPanel bleed>
        <div className="mx-auto w-full max-w-[61rem] py-8 text-center sm:py-12">
          <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
            Start with a properly organized company.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-white/85">
            Creating your account takes a few minutes. Nothing is signed or paid until you have reviewed your engagement
            letter.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <StartLink className="text-brand-navy bg-white hover:bg-stone-100" />
            <Link
              href={SIGN_IN_HREF}
              className="text-sm font-semibold text-white/90 underline-offset-4 hover:underline"
            >
              Already a client? Sign in
            </Link>
          </div>
        </div>
      </NavyPanel>

      <ContentFooter className="max-w-5xl px-6" />
      <p className="mx-auto w-full max-w-5xl px-6 pb-8 text-xs leading-5 text-stone-500">
        This page is general information, not legal advice.
      </p>
    </main>
  )
}
