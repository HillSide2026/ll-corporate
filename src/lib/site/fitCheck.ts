/**
 * Fit check on the incorporation site's public page (ML1 2026-12-17). Anonymous: answers stay in the
 * visitor's browser and are never stored or sent, because nothing about a matter is collected before
 * the conflict check clears. It returns a path, never a recommended structure or statute (LLINV-006 §4).
 *
 * Questions follow the CORP-001 intake form (Step0_Intake, sections 2, 3, 4 and 6) and the frame's
 * TYPE_ROUTING; paths follow the SOP screens and the frame redlines.
 */
export type FitPath = "online" | "talk" | "not-offered"

export type FitOption = { label: string; path?: Exclude<FitPath, "online">; reason?: string }
export type FitQuestion = { id: string; label: string; options: FitOption[] }

export const fitQuestions: FitQuestion[] = [
  {
    id: "existing",
    label: "Is the business already incorporated?",
    options: [
      { label: "No" },
      {
        label: "Yes",
        path: "talk",
        reason: "An existing corporation calls for a different service.",
      },
    ],
  },
  {
    id: "business",
    label: "Which best describes the business?",
    options: [
      { label: "Start-up" },
      { label: "Family business" },
      { label: "Owner-operated small business" },
      { label: "Subsidiary of another company" },
      {
        label: "Mining or mineral exploration",
        path: "talk",
        reason: "Mining corporations can have extra director and ownership rules.",
      },
      {
        label: "Money services or payments",
        path: "talk",
        reason: "A money services or payments business may also have to register with FINTRAC or the Bank of Canada.",
      },
      {
        label: "Professional practice",
        path: "not-offered",
        reason: "We do not incorporate professional practices, such as medicine, dentistry, law or accounting.",
      },
      { label: "Something else" },
    ],
  },
  {
    id: "abroad",
    label: "Will any owner, director or officer live outside Canada?",
    options: [
      { label: "No" },
      {
        label: "Yes",
        path: "talk",
        reason: "People or parent companies outside Canada add steps, and the fee may differ.",
      },
      { label: "Not sure" },
    ],
  },
  {
    id: "investors",
    label: "Will shares or options be offered to anyone beyond the founders?",
    options: [
      { label: "No" },
      {
        label: "Yes",
        path: "talk",
        reason: "Issuing shares or options to investors, employees or advisors engages securities law.",
      },
      { label: "Not sure" },
    ],
  },
  {
    id: "holding",
    label: "Has anyone suggested holding the shares through a holding company or family trust?",
    options: [
      { label: "No" },
      {
        label: "Yes",
        path: "talk",
        reason:
          "Where a holding company or family trust is to own the shares, it is set up first, as a separate engagement.",
      },
      { label: "Not sure" },
    ],
  },
]

export type FitResult = { path: FitPath; reasons: string[] }

/** Null until every question is answered; a practice we don't take on ends the check at once. */
export function fitResult(answers: Record<string, string>): FitResult | null {
  const chosen = fitQuestions.map((q) => q.options.find((o) => o.label === answers[q.id]))
  const reasonsFor = (path: FitPath) => chosen.flatMap((o) => (o?.path === path && o.reason ? [o.reason] : []))

  const notOffered = reasonsFor("not-offered")
  if (notOffered.length) return { path: "not-offered", reasons: notOffered }
  if (chosen.some((o) => !o)) return null
  const talk = reasonsFor("talk")
  return talk.length ? { path: "talk", reasons: talk } : { path: "online", reasons: [] }
}
