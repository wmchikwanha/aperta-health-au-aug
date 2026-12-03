export interface GuidelineCitation {
  recommendation_id: string; chunk_id: string; source_id: string; name: string;
  version: string; publication_date: string | null; publication_year: number;
  url: string; section_reference: string; recommendation_text: string; page_number: number | null;
}
export const NOTE_SECTIONS = ["history_and_mse", "client_preferences_and_goals", "consent", "clinician_diagnosis", "care_discussion", "risk_and_review", "referral_and_follow_up"] as const;
export type NoteSection = typeof NOTE_SECTIONS[number];
export interface GuidelineDraft {
  documentation_notes: Record<NoteSection, string>;
  cited_recommendation_ids: string[];
}
export function guidelineIsOld(date: string | null, year: number, now = new Date()): boolean {
  const published = new Date(date ?? `${year}-01-01`);
  const threshold = new Date(published);
  threshold.setUTCFullYear(threshold.getUTCFullYear() + 2);
  return !Number.isFinite(published.getTime()) || now > threshold;
}
export function chunkGuideline(pages: Array<{ content: string; page_number: number | null; section_title: string }>) {
  return pages.flatMap(page => {
    const words = page.content.trim().split(/\s+/).filter(Boolean);
    const chunks = [];
    // About 500 tokens: 350 words, with 50-word overlap. Pages never merge.
    for (let start = 0; start < words.length; start += 300) {
      chunks.push({ ...page, content: words.slice(start, start + 350).join(" ") });
      if (start + 350 >= words.length) break;
    }
    return chunks;
  });
}
export function validateGuidelineDraft(value: unknown, references: GuidelineCitation[]): value is GuidelineDraft {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const draft = value as Record<string, unknown>;
  if (!draft.documentation_notes || typeof draft.documentation_notes !== 'object' || Array.isArray(draft.documentation_notes)) return false;
  const notes = draft.documentation_notes as Record<string, unknown>;
  if (Object.keys(notes).length !== NOTE_SECTIONS.length || !NOTE_SECTIONS.every(section => typeof notes[section] === 'string' && String(notes[section]).length <= 8000)) return false;
  // Diagnosis is exclusively entered by the clinician, never by the model.
  if (notes.clinician_diagnosis !== '') return false;
  if (!Array.isArray(draft.cited_recommendation_ids)) return false;
  const allowed = new Set(references.map(r => r.recommendation_id));
  const ids = draft.cited_recommendation_ids;
  return (!references.length || ids.length > 0) && ids.every(id => typeof id === 'string' && allowed.has(id)) && new Set(ids).size === ids.length;
}