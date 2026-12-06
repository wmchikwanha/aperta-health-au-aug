import { classifyRiskPhrase, NARRATIVE_RISK_VERSION } from "./narrativeRisk";
import type { CrisisPathwayType, CrisisUrgency } from "../../supabase/functions/_shared/screening-kernels";
export * from "../../supabase/functions/_shared/screening-kernels";

export interface CrisisInputs {
  phq9Item9?: number;
  psqTotal?: number;
  pcl5Total?: number;
  rhs15Positive?: boolean;
  narrativeFlags?: string[];
  isATSI?: boolean;
}

export function determineCrisisPathway(inputs: CrisisInputs) {
  const assertions = (inputs.narrativeFlags ?? []).map(classifyRiskPhrase);
  const pathways = assertions.map(assertion => assertion.pathway);
  const reviewRequired = assertions.some(assertion => assertion.status !== "structured");
  let pathwayType: CrisisPathwayType = "none";
  let urgency: CrisisUrgency = "routine";
  if ((inputs.phq9Item9 ?? 0) >= 1 || pathways.includes("active-suicidality")) pathwayType = "active-suicidality";
  else if ((inputs.psqTotal ?? 0) >= 3 || pathways.includes("psychotic-agitation")) pathwayType = "psychotic-agitation";
  else if (pathways.includes("command-hallucinations")) pathwayType = "command-hallucinations";
  else if (pathways.includes("dfv")) pathwayType = "dfv";
  else if (pathways.includes("child-safety")) pathwayType = "child-safety";
  else if (pathways.includes("substance-crisis")) pathwayType = "substance-crisis";
  else if (pathways.includes("safeguarding")) pathwayType = "safeguarding";

  if (["active-suicidality", "psychotic-agitation", "command-hallucinations", "child-safety"].includes(pathwayType)) urgency = "immediate";
  else if (pathwayType !== "none" || (inputs.pcl5Total ?? 0) >= 33 || inputs.rhs15Positive) urgency = "urgent";

  const crisisNumber = pathwayType === "dfv" ? "1800RESPECT 1800 737 732" : inputs.isATSI ? "13YARN 13 92 76" : pathwayType === "active-suicidality" ? "Lifeline 13 11 14 / Suicide Call Back 1300 659 467" : "Lifeline 13 11 14";
  const requiredActions = pathwayType === "none"
    ? [(inputs.pcl5Total ?? 0) >= 33 || inputs.rhs15Positive ? "Arrange urgent trauma-informed clinical review." : "Continue routine monitoring and psychoeducation."]
    : ["Do not leave the person unsupported.", "Open the crisis workflow and notify the supervising clinician.", "Call 000 if there is immediate danger.", "Acknowledge the alert before closing this screening."];
  if (reviewRequired) requiredActions.push("Unresolved narrative assertion: clinician review required; do not interpret no pathway as absence of risk.");
  return { pathwayType, urgency, requiredActions, crisisNumber, emergencyNumber: "000", sessionClosureBlocked: pathwayType !== "none" || reviewRequired, reviewRequired, narrativeRulesVersion: NARRATIVE_RISK_VERSION };
}

const MHGAP_MODULES = {
  suicide: { moduleCode: "SUI", moduleName: "Suicide / Self-Harm", interventions: ["Ensure immediate safety and supportive supervision", "Assess intent, plan, means and protective factors", "Arrange urgent referral and follow-up"] },
  psychosis: { moduleCode: "PSY", moduleName: "Psychoses", interventions: ["Use calm, non-confrontational engagement", "Assess risk and possible medical or substance causes", "Arrange specialist review"] },
  depression: { moduleCode: "DEP", moduleName: "Depression", interventions: ["Provide psychoeducation and psychosocial support", "Strengthen social supports", "Schedule outcome monitoring and follow-up"] },
  trauma: { moduleCode: "OTH-TRAUMA", moduleName: "Trauma-related distress", interventions: ["Use trauma-informed stabilisation", "Avoid repeated detailed trauma retelling", "Refer for culturally safe trauma-focused care"] },
  substance: { moduleCode: "SUB", moduleName: "Disorders due to substance use", interventions: ["Assess immediate intoxication or withdrawal risk", "Use brief motivational intervention", "Coordinate appropriate specialist support"] },
  distress: { moduleCode: "OTH-DWD", moduleName: "Distress without disorder", interventions: ["Validate distress without assigning a disorder", "Offer psychoeducation and practical psychosocial support", "Use watchful waiting with planned review"] },
} as const;

export function selectMHGAPModule(diagnosticCategory: string, severity: string) {
  const value = `${diagnosticCategory} ${severity}`.toLowerCase();
  if (value.includes("suicid") || value.includes("self-harm")) return MHGAP_MODULES.suicide;
  if (value.includes("psych") || value.includes("halluc")) return MHGAP_MODULES.psychosis;
  if (value.includes("substance") || value.includes("alcohol")) return MHGAP_MODULES.substance;
  if (value.includes("ptsd") || value.includes("trauma")) return MHGAP_MODULES.trauma;
  if (value.includes("depress") && !value.includes("minimal") && !value.includes("subthreshold")) return MHGAP_MODULES.depression;
  return MHGAP_MODULES.distress;
}

export function determineATSTriageLevel(inputs: { crisisPathway: ReturnType<typeof determineCrisisPathway>; vitalSigns?: Record<string, string | number | boolean>; consciousness?: string }) {
  const consciousness = (inputs.consciousness ?? "alert").toLowerCase();
  const unstableVitals = Object.values(inputs.vitalSigns ?? {}).some(value => value === false || value === "unstable");
  if (consciousness !== "alert" || unstableVitals || inputs.crisisPathway.pathwayType === "command-hallucinations") return { atsLevel: 1 as const, timeToTreatment: "Immediate" };
  if (inputs.crisisPathway.urgency === "immediate") return { atsLevel: 2 as const, timeToTreatment: "Within 10 minutes" };
  if (inputs.crisisPathway.urgency === "urgent") return { atsLevel: 3 as const, timeToTreatment: "Within 30 minutes" };
  if (inputs.crisisPathway.pathwayType !== "none") return { atsLevel: 4 as const, timeToTreatment: "Within 60 minutes" };
  return { atsLevel: 5 as const, timeToTreatment: "Within 120 minutes" };
}

export function determineDistressPathway(scores: number[]) {
  const elevated = scores.some(score => score > 0);
  return elevated
    ? { pathway: "distress-without-disorder", formulation: "Distress is present below disorder thresholds.", actions: MHGAP_MODULES.distress.interventions }
    : { pathway: "routine-wellbeing", formulation: "No current screening threshold is crossed.", actions: ["Continue routine wellbeing monitoring."] };
}

export function containsMedicationDosage(value: unknown): boolean {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return /\b\d+(?:\.\d+)?\s*(?:mg|mcg|µg|g|ml|units?)\b/i.test(text);
}