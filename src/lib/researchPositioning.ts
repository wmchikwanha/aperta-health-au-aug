export const PROTOTYPE_DESCRIPTION = "Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It makes no diagnosis. Demonstration only, synthetic data only.";
export const PROTOTYPE_NOTICE = "RESEARCH PROTOTYPE · SYNTHETIC DATA ONLY · NOT FOR CLINICAL USE · MAKES NO DIAGNOSIS";
export const IDIOM_NOTICE = "Entries are drawn from published guidance and are provisional. They have not been reviewed by any expert panel.";
export const CONFIDENCE_NOTICE = "model's self-reported confidence (uncalibrated, not a measure of accuracy)";
export const REVIEW_NOTICE = "The AI drafts; the clinician reviews, edits and signs. Nothing enters the record without sign-off.";
export const PROTOTYPE_LIMITATIONS = [
  "It does not diagnose, triage or recommend treatment.",
  "It has not been evaluated with clinicians or clients.",
  "Its confidence figures are not calibrated.",
  "Risk flags come from a deterministic rules engine kept separate from the language model, and are prompts for the clinician, not decisions.",
];