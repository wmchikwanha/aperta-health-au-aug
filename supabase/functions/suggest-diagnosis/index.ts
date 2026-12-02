import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.1";
import { normalizeCalculatedScores } from "../_shared/clinical-rules.ts";
import { loadAIConfig, AIConfigError, logConfidence } from "../_shared/ai-registry.ts";
import { guardInput, wrapUserContent } from "../_shared/input-guard.ts";
import { resolveCandidate, SNOMED_EDITION, ICD10AM_EDITION, DSM_VERSION, type SnomedRow } from "../_shared/terminology.ts";
import { callWithValidation, logInference, SCHEMAS, FAIL_SAFE_MESSAGE, findCulturalFlags, loadDoNotPathologise } from "../_shared/output-guard.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const DIAGNOSTIC_ROLES = ["admin", "psychiatrist"];

function createServiceClient() {
  return createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
  );
}

async function logAuditEvent(userId: string, role: string, action: string, outcome: string, metadata?: Record<string, unknown>) {
  try {
    const svc = createServiceClient();
    await svc.from("audit_events").insert({
      actor_id: userId,
      actor_role: role,
      action,
      resource_type: "edge_function",
      outcome,
      source: "edge_function",
      metadata: metadata ?? null,
    });
  } catch (e) {
    console.error("Audit log failed:", e);
  }
}

async function enforceDiagnosticRole(req: Request): Promise<{ userId: string; role: string } | Response> {
  const authHeader = req.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) {
    return new Response(JSON.stringify({ error: "Unauthorized — no token provided" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_ANON_KEY")!,
    { global: { headers: { Authorization: authHeader } } }
  );
  const { data: userData, error: userError } = await supabase.auth.getUser();
  if (userError || !userData?.user) {
    return new Response(JSON.stringify({ error: "Unauthorized — invalid token" }), {
      status: 401, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  const userId = userData.user.id;
  const svc = createServiceClient();
  const { data: roles } = await svc.from("user_roles").select("role").eq("user_id", userId);
  const userRole = roles?.[0]?.role;
  if (!userRole || !DIAGNOSTIC_ROLES.includes(userRole)) {
    await logAuditEvent(userId, userRole || "unknown", "suggest_diagnosis", "denied", { reason: "insufficient_role" });
    return new Response(JSON.stringify({ error: "Forbidden — only psychiatrists and admins can access clinician diagnosis and coding" }), {
      status: 403, headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
  await logAuditEvent(userId, userRole, "suggest_diagnosis", "success");
  return { userId, role: userRole };
}

interface ScreeningData {
  PHQ9?: { score: number; severity: string };
  GAD7?: { score: number; severity: string };
  PCL5?: { score: number; severity: string };
  MMSE?: { score: number; interpretation: string };
  PSQ?: { score: number; positiveScreens: string[] };
  PRIMER5?: { score: number; riskLevel: string };
}

interface MSEFindings {
  appearance?: string; behavior?: string; speech?: string; mood?: string; affect?: string;
  thought_process?: string; thought_content?: string; perceptions?: string;
  cognition?: string; insight?: string; judgment?: string; risk_assessment?: string;
}

interface DiagnosticRequest {
  screeningData: ScreeningData;
  mseFindings: MSEFindings;
  patientContext?: { age?: number; gender?: string; culturalBackground?: string; presentingComplaint?: string; };
  framework: 'ICD-10' | 'ICD-11' | 'DSM-5';
  calculatedScores?: Record<string, unknown>;
  extractedEntities?: Record<string, unknown>;
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: corsHeaders });

  try {
    const authResult = await enforceDiagnosticRole(req);
    if (authResult instanceof Response) return authResult;

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    const { screeningData, mseFindings, patientContext, framework, calculatedScores: submittedScores, extractedEntities, patientId, languageOfInput }: DiagnosticRequest & { patientId?: string; languageOfInput?: string } = await req.json();
    let config;
    try { config = await loadAIConfig('suggest-diagnosis'); } catch (e) { if (e instanceof AIConfigError) return new Response(JSON.stringify({ error: e.message }), { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }); throw e; }
    const calculatedScores = normalizeCalculatedScores(submittedScores);

    const frameworkInstructions = framework === 'ICD-10'
      ? `Use ICD-10-AM 12th Edition (2024, Australian Modification) Chapter V codes exclusively.`
      : framework === 'ICD-11'
      ? `Use ICD-11 diagnostic codes exclusively (e.g., 6A70 MDD, 6B41 Complex PTSD).`
      : `Use DSM-5-TR diagnostic codes exclusively.`;

    const frameworkLabel = framework === 'DSM-5' ? 'DSM-5-TR' : framework;

    const systemPrompt = `${config.systemPrompt}

    RUNTIME FRAMEWORK: Use ${frameworkLabel} diagnostic criteria exclusively.
    ${frameworkInstructions}

    CULTURAL CONTEXT: Recognise idioms like ḍayqa ṣadr (Arabic), jigaram khun (Dari), suy nghĩ nhiều (Vietnamese).
    Apply the Social and Emotional Wellbeing (SEWB) framework for Indigenous patients.

    Scores supplied in CALCULATED SCORES are deterministic and locked. Do not rescore, alter, or invent scores. Extracted entities are unverified documentation support. Never prescribe or suggest medication dosages. Flag uncertainty rather than filling gaps. Every suggestion requires clinician review.

    CRITICAL: You must return your response as a valid JSON object with the following structure:
    {
      "primaryDiagnosis": { "code": "", "name": "", "icd10am_code": "", "icd11_code": "", "dsm5tr_code": "", "confidence": 0.0, "supportingEvidence": [], "reasoning": "",
        "evidence": [{ "source": "narrative|screening|cultural_idiom", "quote_or_score": "", "relevance": "" }],
        "limitations": "" },
      "differentialDiagnoses": [{ "code": "", "name": "", "confidence": 0.0, "supportingEvidence": [], "reasoning": "", "evidence": [], "limitations": "" }],
      "differentialConsiderations": [{ "diagnosis": "", "reason_deprioritised": "" }],
      "conflictingSignals": false,
      "conflictDescription": "",
      "insufficientInformation": false,
      "limitations": "",
      "culturalFormulation": "",
      "clinicalAlerts": [],
      "additionalAssessments": []
    }
    confidence values are decimals between 0 and 1. Every evidence item must quote the clinical data or cite a locked score; never invent evidence. Set conflictingSignals true when screening scores and narrative point different ways. Set insufficientInformation true (and give an empty primary code) when data cannot support a suggestion.`;

    const clinicalSummary = `${buildClinicalSummary(screeningData, mseFindings, patientContext)}\n### CALCULATED SCORES — LOCKED\n${JSON.stringify(calculatedScores)}\n### EXTRACTED ENTITIES — UNVERIFIED\n${JSON.stringify(extractedEntities ?? {})}`;

    const guard = guardInput(clinicalSummary, 30000);
    const call = () => fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${LOVABLE_API_KEY}` },
      body: JSON.stringify({ model: config.model, messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: wrapUserContent(guard.text, 'clinical_summary') }], response_format: { type: "json_object" } }),
    });
    const outcome = await callWithValidation<any>(call, SCHEMAS['suggest-diagnosis']);
    const base = { function_name: 'suggest-diagnosis', actor_id: authResult.userId, model_id: config.provenance.model_id, prompt_template_id: config.provenance.prompt_template_id, attempts: outcome.attempts, injection_patterns: guard.detections, pii: guard.pii, input_chars: clinicalSummary.length };
    if (outcome.gatewayStatus) return new Response(JSON.stringify({ error: `AI Gateway error: ${outcome.gatewayStatus}` }), { status: outcome.gatewayStatus, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    if (!outcome.ok) {
      await logInference({ ...base, schema_valid: false, latency_ms: outcome.latencyMs, dosage_blocked: outcome.dosageBlocked, failure_reason: outcome.reason });
      await logConfidence({ function_name: 'suggest-diagnosis', clinician_id: authResult.userId, raw_confidence: null, patient_id: patientId ?? null, language_of_input: languageOfInput ?? null, provenance: config.provenance, error: true });
      return new Response(JSON.stringify({ error: FAIL_SAFE_MESSAGE, failSafe: true }), { headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
    }
    const suggestions = outcome.value;
    const culturalFlags = findCulturalFlags(clinicalSummary, JSON.stringify(suggestions), await loadDoNotPathologise());
    await logInference({ ...base, schema_valid: true, latency_ms: outcome.latencyMs, cultural_flags: culturalFlags });

    const confidence = typeof suggestions.confidence === 'number' ? suggestions.confidence : suggestions.primaryDiagnosis?.confidence ?? null;
    await logConfidence({ function_name: 'suggest-diagnosis', clinician_id: authResult.userId, raw_confidence: confidence, patient_id: patientId ?? null, language_of_input: languageOfInput ?? null, provenance: config.provenance });
    const idiomsConsidered = await matchIdioms(clinicalSummary);
    const toUnit = (c: unknown) => typeof c === 'number' ? (c > 1 ? c / 100 : c) : null;
    const reasoningTrace = {
      primary: { code: suggestions.primaryDiagnosis?.code, name: suggestions.primaryDiagnosis?.name, codes: { icd10am: suggestions.primaryDiagnosis?.icd10am_code ?? null, icd11: suggestions.primaryDiagnosis?.icd11_code ?? null, dsm5tr: suggestions.primaryDiagnosis?.dsm5tr_code ?? null }, confidence: toUnit(suggestions.primaryDiagnosis?.confidence), evidence: suggestions.primaryDiagnosis?.evidence ?? [], limitations: suggestions.primaryDiagnosis?.limitations ?? null },
      differential_considerations: suggestions.differentialConsiderations ?? [],
      limitations: suggestions.limitations ?? null,
      conflicting_signals: Boolean(suggestions.conflictingSignals),
      conflict_description: suggestions.conflictDescription ?? null,
      insufficient_information: Boolean(suggestions.insufficientInformation) || !suggestions.primaryDiagnosis?.code,
      idioms_considered: idiomsConsidered,
      locked_scores: calculatedScores,
      provenance: config.provenance,
      generated_at: new Date().toISOString(),
    };
    // Resolve every candidate against curated SNOMED CT-AU mappings — never trust LLM codes alone.
    const { data: snomedRows } = await createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
      .from('snomed_mappings').select('snomed_concept_id, snomed_fsn, snomed_preferred_term, icd10am_code, icd11_code, dsm5tr_code, cultural_idiom_links, severity_qualifier, diagnostic_category').eq('is_active', true);
    const rows = (snomedRows ?? []) as SnomedRow[];
    if (suggestions.primaryDiagnosis?.code) suggestions.primaryDiagnosis = resolveCandidate(suggestions.primaryDiagnosis, rows, clinicalSummary);
    if (Array.isArray(suggestions.differentialDiagnoses)) suggestions.differentialDiagnoses = suggestions.differentialDiagnoses.map((d: any) => resolveCandidate(d, rows, clinicalSummary));
    const result = {
      ...suggestions,
      terminology: { snomed_edition: SNOMED_EDITION, icd10am_edition: ICD10AM_EDITION, dsm_version: DSM_VERSION },
      reasoningTrace,
      confidence,
      provenance: config.provenance,
      safety: { pii_scrubbed: guard.pii, injection_detected: guard.detections.length > 0, injection_patterns: guard.detections, cultural_flags: culturalFlags },
      framework: frameworkLabel,
      generatedAt: new Date().toISOString(),
      disclaimer: 'AI-generated suggestion requiring clinical review. The final diagnosis is the responsibility of the treating clinician.',
      calculatedScores,
    };

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    console.error('Error in suggest-diagnosis:', error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : 'Unknown error' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});

async function matchIdioms(text: string) {
  const { data } = await createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!)
    .from('cultural_idioms').select('id, idiom, language_code, literal_translation, match_terms, do_not_pathologise, guidance');
  const lower = text.toLowerCase();
  return (data ?? []).filter((i: any) => [i.idiom, ...(i.match_terms ?? [])].some((t: string) => t && lower.includes(String(t).toLowerCase())))
    .map((i: any) => ({ id: i.id, term: i.idiom, language: i.language_code, gloss: i.literal_translation, guidance_type: i.do_not_pathologise ? 'do-not-pathologise' : /crisis|suicid|self-harm/i.test(i.guidance ?? '') ? 'crisis-probe' : 'clinical-note', guidance: i.guidance }));
}

function buildClinicalSummary(screeningData: ScreeningData, mseFindings: MSEFindings, patientContext?: any): string {
  let summary = '## CLINICAL DATA FOR ANALYSIS\n\n';

  if (patientContext) {
    summary += `### 1. Patient Context\n- Age: ${patientContext.age}\n- Gender: ${patientContext.gender}\n- Cultural Background: ${patientContext.culturalBackground}\n- Presenting Complaint: ${patientContext.presentingComplaint}\n\n`;
  }

  summary += `### 2. Screening Tool Results\n`;
  if (screeningData.PHQ9) summary += `- PHQ-9: ${screeningData.PHQ9.score} (${screeningData.PHQ9.severity})\n`;
  if (screeningData.GAD7) summary += `- GAD-7: ${screeningData.GAD7.score} (${screeningData.GAD7.severity})\n`;
  if (screeningData.PCL5) summary += `- PCL-5: ${screeningData.PCL5.score} (${screeningData.PCL5.severity})\n`;
  if (screeningData.MMSE) summary += `- MMSE: ${screeningData.MMSE.score} (${screeningData.MMSE.interpretation})\n`;
  summary += '\n';

  summary += `### 3. Mental State Examination (MSE)\n`;
  Object.entries(mseFindings).forEach(([key, value]) => {
    if (value) summary += `- ${key.replace('_', ' ').toUpperCase()}: ${value}\n`;
  });

  return summary;
}