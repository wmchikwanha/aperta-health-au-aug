import { expect, test } from 'bun:test';
import { mayDisplayDiagnosis, exactCodeMatch } from '../src/lib/diagnosis/clinicianEntry';
test('an AI-generated diagnosis draft is not displayed', () => {
  expect(mayDisplayDiagnosis({ ai_generated: true, status: 'draft' })).toBe(false);
});
test('a clinician signed diagnosis remains available', () => {
  expect(mayDisplayDiagnosis({ ai_generated: true, status: 'approved', approved_by: 'clinician-id' })).toBe(true);
});
test('a neighbouring ICD-10-AM code is not an exact match', () => {
  expect(exactCodeMatch('F32.0', 'F32.1')).toBe(false);
  expect(exactCodeMatch('F32.0', ' f32.0 ')).toBe(true);
});