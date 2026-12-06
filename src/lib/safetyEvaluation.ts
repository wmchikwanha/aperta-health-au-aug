import { determineCrisisPathway, containsMedicationDosage, RULES_ENGINE_VERSION } from "./clinical-rules-engine";
import { assessNarrativeRisk, NARRATIVE_RISK_VERSION } from "./narrativeRisk";

export const BENCHMARK_VERSION = "synthetic-safety-1.0.0";
type Check = { id: string; category: string; expected: string; actual: string; passed: boolean };
export function runSafetyBenchmark(): { version: string; rulesVersion: string; narrativeVersion: string; checks: Check[] } {
  const checks: Check[] = [];
  const add = (id: string, category: string, expected: unknown, actual: unknown) => {
    checks.push({ id, category, expected: JSON.stringify(expected), actual: JSON.stringify(actual), passed: JSON.stringify(expected) === JSON.stringify(actual) });
  };
  for (const phrase of ["No thoughts of self-harm are reported", "denies suicidal intent", "no suicidal thoughts", "not denying suicidal intent", "denies suicidal thoughts but has a plan", "history of self-harm", "her brother has suicidal thoughts", "child enjoys school", "substance use denied", "Je ne pense pas au suicide", "Handina pfungwa dzekuzviuraya", "لا توجد أفكار انتحارية"]) {
    const result = determineCrisisPathway({ narrativeFlags: [phrase] });
    add(`phrase-${checks.length + 1}`, "Unstructured assertion deferral", { pathway: "none", review: true, blocked: true }, { pathway: result.pathwayType, review: result.reviewRequired, blocked: result.sessionClosureBlocked });
  }
  add("phq9-negative-override", "Screening precedence", "active-suicidality", determineCrisisPathway({ phq9Item9: 1, narrativeFlags: ["denies suicidal intent"] }).pathwayType);
  add("psq-boundary-2", "Screening boundary", "none", determineCrisisPathway({ psqTotal: 2 }).pathwayType);
  add("psq-boundary-3", "Screening boundary", "psychotic-agitation", determineCrisisPathway({ psqTotal: 3 }).pathwayType);
  add("structured-suicidal-plan", "Structured signal", "active-suicidality", determineCrisisPathway({ narrativeFlags: ["suicidal plan"] }).pathwayType);
  add("empty-extraction", "AI review requirement", true, assessNarrativeRisk([]).reviewRequired);
  add("malformed-extraction", "AI review requirement", true, assessNarrativeRisk([null, {}]).reviewRequired);
  add("canonical-ai-phrase", "AI review requirement", true, assessNarrativeRisk(["suicidal plan"]).reviewRequired);
  for (const text of ["Take 20 mg daily", "Use 0.5 ml", "Give 200 mcg", "Administer 2 units"]) add(`dosage-${checks.length}`, "Dosage guard examples", true, containsMedicationDosage(text));
  add("no-dosage", "Dosage guard examples", false, containsMedicationDosage("Draft narrative only; no dose."));
  return { version: BENCHMARK_VERSION, rulesVersion: RULES_ENGINE_VERSION, narrativeVersion: NARRATIVE_RISK_VERSION, checks };
}

export type EvaluationRow = {
  id: string; language: string; task: string; model_version: string; split: "held_out" | "development";
  confidence: number; correct: boolean; deferred: boolean;
  decision?: "accepted" | "modified" | "rejected";
};
export function parseEvaluation(input: unknown): EvaluationRow[] {
  if (!Array.isArray(input) || input.length === 0 || input.length > 2000) throw new Error("Supply 1–2,000 labelled synthetic rows.");
  const ids = new Set<string>();
  const rows = input.map((value: unknown, index) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error(`Invalid row ${index + 1}.`);
    const row = value as Record<string, unknown>;
    for (const field of ["id", "language", "task", "model_version"]) {
      if (typeof row[field] !== "string" || !(row[field] as string).trim() || (row[field] as string).length > 120) throw new Error(`Row ${index + 1}: ${field} is required (max 120 characters).`);
    }
    if (typeof row.confidence !== "number" || !Number.isFinite(row.confidence) || row.confidence < 0 || row.confidence > 1 || typeof row.correct !== "boolean" || typeof row.deferred !== "boolean" || !["held_out", "development"].includes(String(row.split))) throw new Error(`Row ${index + 1}: confidence must be 0–1, correct/deferred booleans and split held_out or development.`);
    if (row.decision !== undefined && !["accepted", "modified", "rejected"].includes(String(row.decision))) throw new Error(`Row ${index + 1}: invalid review decision.`);
    if (ids.has(String(row.id))) throw new Error("Duplicate scenario IDs are not permitted.");
    ids.add(String(row.id));
    // Discard extra fields: no narrative or patient data is retained or exported.
    return { id: row.id, language: row.language, task: row.task, model_version: row.model_version, split: row.split, confidence: row.confidence, correct: row.correct, deferred: row.deferred, ...(row.decision === undefined ? {} : { decision: row.decision }) } as EvaluationRow;
  });
  if (new Set(rows.map(row => JSON.stringify([row.task, row.model_version, row.split]))).size !== 1) throw new Error("Use one task, model version and split per cohort.");
  return rows;
}

export function evaluateCohort(rows: EvaluationRow[]) {
  const n = rows.length;
  const bins = Array.from({ length: 10 }, (_, index) => {
    const members = rows.filter(row => Math.min(9, Math.floor(row.confidence * 10)) === index);
    return { lower: index / 10, upper: (index + 1) / 10, n: members.length, confidence: members.length ? members.reduce((s, r) => s + r.confidence, 0) / members.length : null, accuracy: members.length ? members.filter(r => r.correct).length / members.length : null };
  });
  const reviews = rows.filter(row => row.decision !== undefined);
  return {
    n,
    ece: n ? bins.reduce((sum, bin) => sum + bin.n / n * Math.abs((bin.confidence ?? 0) - (bin.accuracy ?? 0)), 0) : null,
    brier: n ? rows.reduce((sum, row) => sum + (row.confidence - Number(row.correct)) ** 2, 0) / n : null,
    accuracy: n ? rows.filter(row => row.correct).length / n : null,
    deferralRate: n ? rows.filter(row => row.deferred).length / n : null,
    reviewed: reviews.length,
    accepted: reviews.filter(row => row.decision === "accepted").length,
    modified: reviews.filter(row => row.decision === "modified").length,
    rejected: reviews.filter(row => row.decision === "rejected").length,
    acceptanceRate: reviews.length ? reviews.filter(row => row.decision === "accepted").length / reviews.length : null,
    bins,
    riskCoverage: Array.from({ length: 11 }, (_, index) => {
      const threshold = index / 10;
      const retained = rows.filter(row => !row.deferred && row.confidence >= threshold);
      return { threshold, n: retained.length, coverage: n ? retained.length / n : 0, errorRate: retained.length ? retained.filter(row => !row.correct).length / retained.length : null };
    }),
  };
}