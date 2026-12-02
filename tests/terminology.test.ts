import { expect, test } from 'bun:test';
import { isIcd10amShape, resolveCandidate } from '../supabase/functions/_shared/terminology';

test('ICD-10-AM lookup rejects malformed code input', () => {
  expect(isIcd10amShape('F32.0')).toBe(true);
  expect(isIcd10amShape('296.2')).toBe(false);
});
test('no crosswalk is manufactured for an absent code', () => {
  const result = resolveCandidate({ code: 'F32.1', icd11_code: 'invented' }, []);
  expect(result.terminologyStatus).toBe('unmapped');
  expect(result.icd11Code).toBe(null);
  expect(result.snomedConceptId).toBe(null);
});
test('similar category codes do not resolve to a different condition', () => {
  const result = resolveCandidate({ code: 'F32.1' }, [{ snomed_concept_id: 'example', snomed_fsn: 'Example', snomed_preferred_term: 'Example', icd10am_code: 'F32.0', icd11_code: null, dsm5tr_code: null, cultural_idiom_links: [], severity_qualifier: 'mild', diagnostic_category: 'Mood' }]);
  expect(result.terminologyStatus).toBe('unmapped');
});