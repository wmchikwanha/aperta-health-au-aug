import { expect, test } from 'bun:test';
import { chunkGuideline, guidelineIsOld, NOTE_SECTIONS, validateGuidelineDraft, type GuidelineCitation } from '../supabase/functions/_shared/guideline-rules';
const reference: GuidelineCitation = { recommendation_id: 'r1', chunk_id: 'c1', source_id: 's1', name: 'WHO mhGAP', version: '2.0', publication_date: '2016-10-03', publication_year: 2016, url: 'https://www.who.int/', section_reference: 'Documentation', recommendation_text: 'Reference text', page_number: 1 };
const notes = Object.fromEntries(NOTE_SECTIONS.map(section => [section, '']));
test('guidelines older than two years warn, but the exact anniversary does not', () => {
  expect(guidelineIsOld('2023-11-20', 2023, new Date('2025-11-20T00:00:00Z'))).toBe(false);
  expect(guidelineIsOld('2023-11-20', 2023, new Date('2025-11-21T00:00:00Z'))).toBe(true);
  expect(guidelineIsOld(reference.publication_date, 2016, new Date('2026-12-03'))).toBe(true);
});
test('500-token approximate chunks keep overlap and page provenance', () => {
  const chunks = chunkGuideline([{content: Array.from({length:700}, (_,i)=>`word${i}`).join(' '),page_number:7,section_title:'Section'}]);
  expect(chunks).toHaveLength(3); expect(chunks[0].content.split(' ')).toHaveLength(350);
  expect(chunks[1].content.split(' ')[0]).toBe('word300'); expect(chunks[2].page_number).toBe(7);
});
test('unknown or missing recommendation citations fail closed', () => {
  expect(validateGuidelineDraft({documentation_notes:notes,cited_recommendation_ids:['invented']},[reference])).toBe(false);
  expect(validateGuidelineDraft({documentation_notes:notes,cited_recommendation_ids:[]},[reference])).toBe(false);
  expect(validateGuidelineDraft({documentation_notes:notes,cited_recommendation_ids:['r1']},[reference])).toBe(true);
});
test('AI cannot populate the clinician diagnosis field', () => {
  expect(validateGuidelineDraft({documentation_notes:{...notes,clinician_diagnosis:'Depression'},cited_recommendation_ids:['r1']},[reference])).toBe(false);
});
test('no-match notes may not manufacture a citation', () => {
  expect(validateGuidelineDraft({documentation_notes:notes,cited_recommendation_ids:[]},[])).toBe(true);
  expect(validateGuidelineDraft({documentation_notes:notes,cited_recommendation_ids:['r1']},[])).toBe(false);
});