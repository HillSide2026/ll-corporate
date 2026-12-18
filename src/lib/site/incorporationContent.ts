import { type Faq } from "src/lib/portal/leadFaqs"

/**
 * Copy for the public page of the incorporation site (LLP-055, ADR-009). Copywriting step, approved by
 * ML1 2026-12-17; the compliance step is separate and has not yet been run on this copy. The page has two
 * jobs (ML1 2026-12-17): give people who want more information what they need, and get them to create an
 * account or sign in.
 *
 * Fee: CORP-001 Standard, LLPOL-018 §4 in ll-secondbrain (CAD 1,200 plus HST, disbursements
 * included, no administrative fee); shown on this site on ML1's approval of 2026-12-17.
 */
export const INCORPORATION_FEE = {
  amount: "$1,200",
  tax: "plus HST",
  statement:
    "$1,200 plus HST. Government filing fees and the Nuans name search are included. No hourly billing and no administrative charges.",
  instalment: "The fee is paid in instalments, the first when you sign your engagement letter.",
  exception: "A Canadian subsidiary of a company based outside Canada is quoted separately.",
}

export const heroPoints = ["Fixed fee", "Ontario (OBCA) or federal (CBCA)", "Lawyer-reviewed", "Complete minute book"]

/** What the CORP-001 standard fee includes (LLPOL-018 §4). */
export const feeIncludes = [
  "Articles prepared and filed",
  "Share structure from our tested share classes",
  "By-law and organizational resolutions",
  "Founders' shares issued, with certificates",
  "Corporate registers",
  "Complete minute book",
  "Lawyer review throughout",
]

/** What a proper incorporation includes. */
export const reasons = [
  {
    title: "Shares issued correctly",
    body: "Founders' shares are issued by directors' resolution, subscribed for and entered in the securities register, with certificates. Ownership is documented from the first day, not reconstructed later.",
  },
  {
    title: "A structure built to grow",
    body: "Our tested share classes leave room for tax planning, family shareholders and future investors without a restructuring.",
  },
  {
    title: "A minute book that holds up",
    body: "By-laws, organizational resolutions and corporate registers, including the register of individuals with significant control. Every document is reviewed by a lawyer before anything is filed.",
  },
]

/** The lead's side of the CORP-001 SOP (signing and payment left out, ML1 2026-12-17). */
export const incorporationSteps = [
  {
    title: "Create your account",
    body: "It takes a few minutes, with no cost or obligation. We confirm there is no conflict before we take you on.",
  },
  {
    title: "Tell us about the business",
    body: "Name or number, owners, directors and the share split. Anything you are unsure of, your lawyer settles with you.",
  },
  {
    title: "We draft, review and file",
    body: "We prepare the articles and organizational documents, a lawyer reviews everything, and we file in Ontario or with Corporations Canada.",
  },
  {
    title: "Sign and receive your minute book",
    body: "You sign the documents and receive a complete minute book, with a reporting letter on your ongoing filing obligations.",
  },
]

/** What to have ready: from the CORP-001 client RFI (Step1_Kick Off/1.1 RFIs), sections 2 to 6. */
export const haveReady = [
  "A proposed corporate name, or a number name",
  "The owners, and the intended share split",
  "The directors and officers, with their addresses",
  "A sentence or two on what the business will do",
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
    question: "Why a law firm rather than an online incorporation service?",
    answer:
      "A lawyer reviews the share structure and the documents and approves the filing, and the shares are issued and recorded as part of the service. After incorporation, the firm can act on the corporation's later corporate work under a separate engagement.",
  },
  {
    question: "Is the process online?",
    answer:
      "Yes. The account, the conflict check and the incorporation questions are completed online, and documents are delivered by email. Clients can also reach us by email or phone.",
  },
  {
    question: "Does an account create any obligation?",
    answer:
      "No. An account is free. Levine Law acts only once we have confirmed that we can act and an engagement letter is signed. Details of the business, and legal questions, should wait until then.",
  },
  {
    question: "Ontario or federal incorporation?",
    answer:
      "Both create a full corporation. A federal (CBCA) corporation's name is protected across Canada, at least 25% of its directors must be resident Canadians, and it has additional annual filings. An Ontario (OBCA) corporation has no director residency requirement. The choice turns on where the business will operate and who the directors are, and the lawyer on the file reviews it with the client.",
  },
  {
    question: "Does the fee cover a share structure that leaves room to grow?",
    // The approved CORP-001 FAQ answer, as written (ML1 2026-12-09)
    answer:
      "Yes. The fee includes a share structure that leaves room for future tax planning and for new shareholders, provided one of our standard structures fits. These are a single class of common shares; voting and non-voting common shares, where dividends can be paid on one class and not the other (often used for a spouse, an adult family member or a holding company); or either of those with preferred shares that can be issued later in series, which gives room for a future estate freeze or for investors with a simple filing rather than a restructuring. If you need something more tailored, such as a freeze at the outset, several separate dividend classes, special voting or control shares, or employee shares, we would scope and quote that separately. If a holding company is to own the shares, setting it up is a separate incorporation. Either way, your accountant should confirm the tax side before we file.",
  },
  {
    question: "Named or numbered corporation?",
    answer:
      "Either. A numbered corporation can adopt a name later. For a named corporation, we order the Nuans name search and review the results. The search is included in the fee.",
  },
  {
    question: "How long does it take?",
    answer:
      "Timing depends mainly on the signed engagement letter, the first instalment, identification and the answers to our incorporation questions. We file once these are complete and a lawyer has approved the file.",
  },
  {
    question: "What is not included?",
    answer:
      "A shareholders' agreement, tax advice, trademarks, business licences and extra-provincial registration are separate services. Where one is needed, we quote the fee before any work begins.",
  },
  {
    question: "Who does the work?",
    answer:
      "Our team prepares the documents under a lawyer's supervision. A lawyer approves the filing and reviews the documents before they are signed.",
  },
  {
    question: "Are professional corporations included?",
    answer:
      "No. We do not incorporate professional corporations, such as those of doctors, dentists, lawyers or accountants.",
  },
]
