import { type Faq } from "src/lib/portal/leadFaqs"

/**
 * Words and facts on the public page of the incorporation site (LLP-055, ADR-009). DRAFT for ML1.
 *
 * Fee: CORP-001 Standard, LLPOL-018 §4 in ll-secondbrain (CAD 1,200 plus HST, disbursements
 * included, no administrative fee). ML1 2026-12-17 approved showing it on this site. What the fee
 * covers, and that tax is extra, must stay next to it. A foreign company's subsidiary has its own fee.
 */
export const INCORPORATION_FEE = {
  amount: "$1,200",
  tax: "plus HST",
  note: "Government filing fees and the name search are included. There is no administrative fee.",
  instalment: "Paid by instalments. The first is billed when you sign your engagement letter.",
  exception: "A Canadian subsidiary of a foreign company is priced separately.",
}

/** What the CORP-001 standard fee includes (LLPOL-018 §4). */
export const feeIncludes = [
  "Articles of incorporation, prepared and filed, Ontario or federal",
  "Government filing fee, and the Nuans name search for a named corporation",
  "A share structure from our standard share classes",
  "By-law and first resolutions of the directors and shareholders",
  "Founders' shares issued, with share certificates",
  "Corporate registers, including individuals with significant control",
  "A complete minute book",
]

/** The lead's side of the CORP-001 SOP: gates first, then kick off to circulation. */
export const incorporationSteps = [
  {
    title: "Tell us who is involved",
    body: "Create an account and give us names only. We check that we can act for you.",
  },
  {
    title: "Sign and pay the first instalment",
    body: "We send your engagement letter with the scope and the fixed fee.",
  },
  {
    title: "Answer our questions",
    body: "We confirm your identification and collect the name, owners, directors and share details.",
  },
  {
    title: "We prepare, file and review",
    body: "A lawyer approves your file before anything is filed.",
  },
  {
    title: "Sign and receive your minute book",
    body: "You get your signed records and a letter explaining what comes next.",
  },
]

/** Why it matters. Adapted from levine-law.ca/incorporation with the 2026-12-10 compliance edits. */
export const reasons = [
  {
    title: "Keep business debts separate",
    body: "A properly organized and maintained corporation keeps its debts separate from your own. Gaps in the records can put that at risk, and directors can still be personally liable in some cases.",
  },
  {
    title: "Own your shares on paper",
    body: "Filing articles creates the corporation. It does not issue your shares. We prepare the resolutions, subscriptions, certificates and registers that show who owns what.",
  },
  {
    title: "Be ready for a bank, investor or buyer",
    body: "They will ask for your minute book. Yours is complete from the start, so you are not rebuilding records in the middle of a deal.",
  },
]

/** Word for word from levine-law.ca/incorporation. ML1 confirmed permission for all three, 2026-12-10. */
export const testimonials = [
  {
    quote:
      "Matthew is precise in his communication. He delivered exactly what was needed to achieve our outcome. I liked his no-nonsense, no-bs approach!",
    from: "US client, digital platform founder",
  },
  {
    quote:
      "Matthew did the work exactly as promised and he was very helpful throughout the corporate re-organization process. He was easy to talk with and I never felt like I had too many questions.",
    from: "Canadian client, eCommerce innovator",
  },
  {
    quote:
      "Matthew was great to work with - he got to the point and got the documents delivered in a very efficient and high quality manner.",
    from: "International client, SaaS founder",
  },
]

export const incorporationFaqs: Faq[] = [
  {
    question: "Should I incorporate in Ontario or federally?",
    answer:
      "Both create a full corporation. A federal corporation's name is protected across Canada, at least 25% of its directors must be resident Canadians, and it has extra annual filings. Ontario has no director residency requirement. Which one fits depends on where you will operate and who your directors are, and your lawyer will go through it with you once you are a client.",
  },
  {
    question: "Does the fee cover a share structure that leaves room to grow?",
    // The approved CORP-001 FAQ answer, as written (ML1 2026-12-09)
    answer:
      "Yes. The fee includes a share structure that leaves room for future tax planning and for new shareholders, provided one of our standard structures fits. These are a single class of common shares; voting and non-voting common shares, where dividends can be paid on one class and not the other (often used for a spouse, an adult family member or a holding company); or either of those with preferred shares that can be issued later in series, which gives room for a future estate freeze or for investors with a simple filing rather than a restructuring. If you need something more tailored, such as a freeze at the outset, several separate dividend classes, special voting or control shares, or employee shares, we would scope and quote that separately. If a holding company is to own the shares, setting it up is a separate incorporation. Either way, your accountant should confirm the tax side before we file.",
  },
  {
    question: "Do I need a company name?",
    answer:
      "No. You can incorporate with a number and add a name later. If you want a name from the start, we order the Nuans name search and review the results. The search is included in the fee.",
  },
  {
    question: "What is not included?",
    answer:
      "A shareholders' agreement, tax advice, trademarks, licences and extra-provincial registrations are separate. If you need one, tell us and we will quote it before any work is done.",
  },
  {
    question: "How long does it take?",
    answer:
      "It depends mostly on how soon we have your signed engagement letter, first instalment, identification and completed questions. We file once all of those are in and your lawyer has approved the file.",
  },
  {
    question: "Who does the work?",
    answer:
      "Our team prepares your documents under a lawyer's supervision. A lawyer approves the filing and reviews your documents before you sign them.",
  },
  {
    question: "When does Levine Law become my lawyer?",
    answer:
      "Once we have confirmed we can act and you have signed an engagement letter. Until then, please don't send us details of your business or any legal question. Creating an account doesn't commit you to anything.",
  },
  {
    question: "Do you incorporate professional corporations?",
    answer:
      "No. If you are a regulated professional, such as a doctor, dentist, lawyer or accountant, incorporating your practice, you will need another firm.",
  },
]
