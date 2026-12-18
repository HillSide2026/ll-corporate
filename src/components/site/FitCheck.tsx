"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"

import { brandButton, brandCard } from "src/components/brand/Brand"
import { fitQuestions, fitResult } from "src/lib/site/fitCheck"
import { cn } from "@/lib/utils"

/** Anonymous: answers live only in this component's state. */
export function FitCheck({ startHref, contactEmail }: { startHref: string; contactEmail: string }) {
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const result = fitResult(answers)

  return (
    <div className={cn(brandCard, "p-6 sm:p-9")}>
      <div className="space-y-7">
        {fitQuestions.map((question) => (
          <fieldset key={question.id}>
            <legend className="text-[15px] font-semibold text-stone-950">{question.label}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.label
                return (
                  <button
                    key={option.label}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setAnswers((prev) => ({ ...prev, [question.id]: option.label }))}
                    className={cn(
                      "rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors",
                      selected
                        ? "border-brand-blue bg-brand-blue text-white"
                        : "border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                    )}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div role="status" className="mt-8 border-t border-stone-200 pt-7">
        {!result ? (
          <p className="text-sm text-stone-500">
            The starting point shows once all five are answered. Answers stay on this page; nothing is saved or sent.
          </p>
        ) : result.path === "online" ? (
          <>
            <p className="font-display text-xl font-semibold text-stone-950">
              Your incorporation can be completed online.
            </p>
            <p className="mt-2 text-[15px] leading-7 text-stone-600">Create your account to begin.</p>
            <a href={startHref} className={cn(brandButton, "bg-brand-blue hover:bg-brand-navy mt-5 w-full sm:w-auto")}>
              Start your incorporation
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </>
        ) : (
          <>
            <p className="font-display text-xl font-semibold text-stone-950">
              {result.path === "talk"
                ? "Your structure needs a conversation with a lawyer first."
                : "This is outside the incorporation service."}
            </p>
            <ul className="mt-3 space-y-2 text-[15px] leading-7 text-stone-600">
              {result.reasons.map((reason) => (
                <li key={reason}>{reason}</li>
              ))}
            </ul>
            {result.path === "talk" ? (
              <p className="mt-3 text-[15px] leading-7 text-stone-600">Email us and we will arrange a time.</p>
            ) : null}
            {result.path === "talk" ? (
              <a
                href={`mailto:${contactEmail}?subject=Incorporation`}
                className={cn(brandButton, "bg-brand-blue hover:bg-brand-navy mt-5 w-full sm:w-auto")}
              >
                {contactEmail}
              </a>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
