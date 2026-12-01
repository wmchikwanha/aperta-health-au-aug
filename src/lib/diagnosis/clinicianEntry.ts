/** Historical AI drafts stay in the audit store, not the clinician's diagnosis form. */
export function mayDisplayDiagnosis(record: { ai_generated?: boolean | null; status?: string | null; approved_by?: string | null }) {
  return record.ai_generated !== true || (record.status === 'approved' && Boolean(record.approved_by));
}

/** Coding matches must be exact: never infer a code from a neighbouring category. */
export function exactCodeMatch(a: string | null | undefined, b: string) {
  return Boolean(a) && a?.trim().toUpperCase() === b.trim().toUpperCase();
}