export const PROTOTYPE_DESCRIPTION = "Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It makes no diagnosis. Demonstration only, synthetic data only.";
export const PROTOTYPE_NOTICE = "RESEARCH PROTOTYPE · SYNTHETIC DATA ONLY · NOT FOR CLINICAL USE · MAKES NO DIAGNOSIS";
export const IDIOM_NOTICE = "Entries are drawn from published guidance and are provisional. They have not been reviewed by any expert panel.";
export const CONFIDENCE_NOTICE = "model's self-reported confidence (uncalibrated, not a measure of accuracy)";
export const REVIEW_NOTICE = "The AI drafts; the clinician reviews, edits and signs. Nothing enters the record without sign-off.";
export const REGULATORY_NOTICE = "Regulatory status has not been formally assessed. No TGA approval, ARTG inclusion, exclusion or exemption is claimed. Research-use wording and clinician review do not establish regulatory compliance; the software's intended purpose and functions must be assessed before any clinical supply or use.";
export const RESEARCH_USE_NOTICE = "Use invented scenarios only. Do not enter real client information or use outputs for diagnosis, triage, treatment selection, patient monitoring or emergency response. Draft notes, translations, screening scores, risk flags and coding references are demonstration outputs, not clinical advice. Review translations alongside the speaker's original words; errors and omissions may occur.";
export const EMERGENCY_NOTICE = "This prototype is not an emergency service and is not monitored for emergencies. In Australia, call 000 for immediate danger; elsewhere contact local emergency services. Do not wait for an app response.";
export const EXPORT_REGULATORY_NOTICE = "Research only. Regulatory status not assessed; no TGA approval or exemption is claimed.";
export const EXPORT_USE_NOTICE = "Not for diagnosis, triage, treatment selection, patient monitoring or emergency response.";
export const TGA_GUIDANCE_URL = "https://www.tga.gov.au/resources/guidance/understanding-clinical-decision-support-system-software-regulation";
export const PROTOTYPE_LIMITATIONS = [
  "It does not diagnose, triage or recommend treatment.",
  "It has not been evaluated with clinicians or clients.",
  "Its confidence figures are not calibrated.",
  "Risk flags come from a deterministic rules engine kept separate from the language model, and are prompts for the clinician, not decisions.",
];