import { describe, expect, test } from "bun:test";
import { determineCrisisPathway } from "../src/lib/clinical-rules-engine";
import { assessNarrativeRisk } from "../src/lib/narrativeRisk";
import { evaluateCohort, parseEvaluation, runSafetyBenchmark } from "../src/lib/safetyEvaluation";

describe("conservative risk review", () => {
  for (const phrase of ["No thoughts of self-harm are reported", "denies suicidal intent", "not denying suicidal intent", "denies suicidal thoughts but has a plan", "child enjoys school", "substance use denied", "Je ne pense pas au suicide", "Handina pfungwa dzekuzviuraya", "لا توجد أفكار انتحارية"]) {
    test(`does not convert '${phrase}' into a system crisis decision`, () => {
      const result = determineCrisisPathway({ narrativeFlags: [phrase] });
      expect(result.pathwayType).toBe("none");
      expect(result.reviewRequired).toBe(true);
      expect(result.sessionClosureBlocked).toBe(true);
    });
  }
  test("positive screening is never cancelled by negated narrative", () => {
    expect(determineCrisisPathway({ phq9Item9: 1, narrativeFlags: ["denies suicidal intent"] }).pathwayType).toBe("active-suicidality");
  });
  test("every AI extraction requires review, including empty and malformed output", () => {
    for (const phrases of [[], undefined, [null], ["suicidal plan"]]) expect(assessNarrativeRisk(phrases).reviewRequired).toBe(true);
  });
  test("benchmark exposes concrete checks and failures", () => {
    const result = runSafetyBenchmark();
    expect(result.checks).toHaveLength(24);
    expect(result.checks.filter(check => !check.passed)).toEqual([]);
  });
});

const base = { language: "en", task: "extraction", model_version: "fixture-v1", split: "held_out", deferred: false };
describe("labelled cohort metrics", () => {
  test("ECE and Brier use independent correctness labels, not acceptance", () => {
    const rows = parseEvaluation([{ ...base, id: "a", confidence: 0.8, correct: true, decision: "rejected" }, { ...base, id: "b", confidence: 0.8, correct: false, decision: "accepted", deferred: true }]);
    const metrics = evaluateCohort(rows);
    expect(metrics.ece).toBeCloseTo(0.3, 8);
    expect(metrics.brier).toBeCloseTo(0.34, 8);
    expect(metrics.deferralRate).toBe(0.5);
    expect(metrics.acceptanceRate).toBe(0.5);
    expect(metrics.riskCoverage[8]).toEqual({ threshold: 0.8, n: 1, coverage: 0.5, errorRate: 0 });
  });
  test("confidence 1 belongs to final bin and empty retention is not zero risk", () => {
    const metrics = evaluateCohort(parseEvaluation([{ ...base, id: "a", confidence: 1, correct: false, deferred: true }]));
    expect(metrics.bins[9].n).toBe(1);
    expect(metrics.riskCoverage[0].errorRate).toBeNull();
    expect(metrics.acceptanceRate).toBeNull();
  });
  test("rejects invalid probabilities, duplicate scenarios and mixed cohorts", () => {
    const valid = { ...base, id: "a", confidence: 0.6, correct: true };
    expect(() => parseEvaluation([{ ...valid, confidence: 60 }])).toThrow();
    expect(() => parseEvaluation([valid, valid])).toThrow();
    expect(() => parseEvaluation([valid, { ...valid, id: "b", model_version: "other" }])).toThrow();
    expect(() => parseEvaluation([])).toThrow();
  });
});