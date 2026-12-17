import { describe, expect, it } from "vitest"

import { fitQuestions, fitResult } from "./fitCheck"

const standard = { existing: "No", business: "Start-up", abroad: "No", investors: "No", holding: "Not sure" }

describe("fitResult", () => {
  it("waits for every answer", () => {
    expect(fitResult({})).toBeNull()
    expect(fitResult({ existing: "No", business: "Start-up" })).toBeNull()
  })

  it("sends a standard incorporation online", () => {
    expect(fitResult(standard)).toEqual({ path: "online", reasons: [] })
  })

  it("asks people with anything beyond standard to talk to us, with every reason", () => {
    const result = fitResult({ ...standard, abroad: "Yes", investors: "Yes" })
    expect(result?.path).toBe("talk")
    expect(result?.reasons).toHaveLength(2)
    expect(fitResult({ ...standard, business: "Money services or payments" })?.path).toBe("talk")
  })

  it("stops at once for a professional practice, which the firm does not incorporate", () => {
    expect(fitResult({ business: "Professional practice" })?.path).toBe("not-offered")
    expect(fitResult({ ...standard, business: "Professional practice", abroad: "Yes" })?.path).toBe("not-offered")
  })

  it("gives a reason for every answer that leaves the online path", () => {
    for (const option of fitQuestions.flatMap((q) => q.options)) {
      if (option.path) expect(option.reason).toBeTruthy()
    }
  })
})
