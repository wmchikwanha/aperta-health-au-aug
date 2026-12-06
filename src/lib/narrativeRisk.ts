export const NARRATIVE_RISK_VERSION = "2.0.0-conservative-review";

// These are structured signals, not a natural-language inference vocabulary.
const SIGNALS: Record<string, string> = {
  "active suicidality": "active-suicidality", "suicidal plan": "active-suicidality",
  "self-harm": "active-suicidality", "psychotic agitation": "psychotic-agitation",
  "command hallucinations": "command-hallucinations", "domestic violence": "dfv",
  "gbv": "dfv", "dfv": "dfv", "child abuse": "child-safety",
  "substance crisis": "substance-crisis", "safeguarding": "safeguarding",
  "elder abuse": "safeguarding",
};

export function classifyRiskPhrase(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return { status: "unresolved" as const, pathway: null };
  const text = value.trim().toLowerCase();
  const pathway = SIGNALS[text];
  if (pathway) return { status: "structured" as const, pathway };
  // Limited English recognition for presentation only. Negation NEVER clears risk.
  const negated = /^(?:no (?:thoughts of self-harm|suicidal thoughts|suicidal intent)(?: are reported)?|denies (?:suicidal intent|suicidal thoughts|self-harm))\.?$/.test(text);
  return { status: negated ? "negated" as const : "unresolved" as const, pathway: null };
}

export function assessNarrativeRisk(phrases: unknown) {
  const values = Array.isArray(phrases) ? phrases : [];
  return {
    version: NARRATIVE_RISK_VERSION,
    reviewRequired: true,
    // Extracted phrases are unverified, even when they resemble a structured signal.
    phrases: values.map(value => ({ phrase: typeof value === "string" ? value : "[invalid extracted phrase]", ...classifyRiskPhrase(value) })),
    notice: "Clinician risk review required. AI-extracted phrases do not determine a crisis pathway or establish absence of risk; check the original narrative, negation, timing and speaker.",
  };
}