export { chunkGuideline, guidelineIsOld, NOTE_SECTIONS } from '../../supabase/functions/_shared/guideline-rules';
export type { GuidelineCitation, GuidelineDraft, NoteSection } from '../../supabase/functions/_shared/guideline-rules';
export const NO_GUIDELINE_MATCH = 'No matching guideline — clinician discretion required.';
export const NOTE_LABELS = {
  history_and_mse: 'History and mental state examination', client_preferences_and_goals: 'Client preferences and goals',
  consent: 'Consent', clinician_diagnosis: 'Clinician-entered diagnosis', care_discussion: 'Care discussion',
  risk_and_review: 'Risk documentation and review', referral_and_follow_up: 'Referral and follow-up',
};
export const MBS_DOCUMENTATION_NOTICE = 'MHTP documentation reference: items 2715 / 2717 — verify current numbers, eligibility and requirements at MBS Online. This prototype is not a completed MHTP or a billing tool. From 1 November 2025, review items including 2712 and ongoing consultation items including 2713 were removed; general attendance items replaced them. Preparation and review are linked to the MyMedicare practice or usual medical practitioner.';
export const MBS_SOURCE_URL = 'https://www.mbsonline.gov.au/';