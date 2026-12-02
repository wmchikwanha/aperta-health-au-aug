import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { isIcd10amShape, ICD10AM_EDITION, SNOMED_EDITION } from '../_shared/terminology.ts';

const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type', 'Content-Type': 'application/json' };
const reply = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers });
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null, { headers });
  if (req.method !== 'POST') return reply({ error: 'Method not allowed' }, 405);
  const url = Deno.env.get('SUPABASE_URL');
  const key = Deno.env.get('SUPABASE_ANON_KEY');
  if (!url || !key) return reply({ error: 'Terminology service unavailable' }, 503);
  const auth = req.headers.get('Authorization') ?? '';
  const db = createClient(url, key, { global: { headers: { Authorization: auth } } });
  const { data: session, error: authError } = await db.auth.getUser(auth.replace(/^Bearer\s+/i, ''));
  if (authError || !session.user) return reply({ error: 'Unauthorized' }, 401);
  try {
    const body = await req.json();
    const code = typeof body.code === 'string' ? body.code.trim().toUpperCase() : '';
    if (!isIcd10amShape(code)) return reply({ valid: false, status: 'invalid_format', code }, 400);
    const { data, error } = await db.from('snomed_mappings').select('snomed_concept_id, snomed_fsn, snomed_preferred_term, icd10am_code, is_active, reviewed_at, source_edition').eq('icd10am_code', code);
    if (error) return reply({ error: 'Terminology lookup failed; retry later' }, 503);
    // A local candidate match is not official edition validation. Fail closed until an authoritative release is supplied.
    return reply({ valid: false, status: data?.length ? 'unverified_demonstration_candidate' : 'unmapped', code,
      candidates: data ?? [], icd10amEdition: ICD10AM_EDITION, snomedEdition: SNOMED_EDITION,
      notice: 'Local demonstration reference only. Authoritative ICD-10-AM and SNOMED CT-AU release verification is not available.' });
  } catch {
    return reply({ error: 'Invalid request' }, 400);
  }
});