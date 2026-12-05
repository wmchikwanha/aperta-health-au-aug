# Batch 8 — demonstration guideline library

## Delivered
- Versioned guideline source registry, document chunks, full-text retrieval and recommendation-reference IDs.
- Administrator PDF/text import with page provenance, overlapping chunks, rights confirmation and atomic supersession; previous editions retained.
- Immutable retrieval records retain scrubbed prompt, model response, retrieved/included chunk IDs, cited IDs and registry provenance.
- Editable, unsigned care-note documentation with clinician-selected guideline topic, blank clinician-only diagnosis field, allowlisted citations and no-match notice.
- Guideline version/date and publication-age warnings on screen and in unsigned PDF exports.
- MHTP documentation headings and MBS 2715/2717 reference notice in notes and case-summary exports; no billing eligibility or compliance certification.
- Existing registered model retained; supported Gateway SDK streaming with schema/dosage guard and citation checks before release.

## Corrections to the brief
- PTSD is NICE NG116, not CG113; CG113 remains labelled as generalised anxiety/panic disorder.
- WHO 2023 third edition describes 30 updated and 18 new recommendations alongside 90 pre-existing recommendations, not only 48 total.
- November 2025 Better Access changes removed review/consultation items including 2712/2713. The care-note view no longer presents the old suggested billing bundle. Other standalone MBS catalogue content was not re-audited in this batch.
- The requested RACGP 2024 edition is not verified and remains an excluded stub.

## Scope and source limitations
This is research documentation infrastructure, not treatment RAG or a system-generated care recommendation. It preserves the overriding no-diagnosis/no-triage/no-treatment-recommendation positioning. No draft enters the patient record automatically; export is explicitly unsigned.

Authorised guideline PDFs are still needed to populate the full source corpus. WHO 2016/2023 and CG113 metadata are dated stubs, excluded from retrieval. NICE reference entries contain only labelled provisional documentation summaries, not imported clinical recommendations. Source currency is not guaranteed by an edition being marked current.

Official references consulted:
- https://www.who.int/publications/i/item/9789240084278
- https://www.who.int/publications/i/item/9789241549790
- https://www.nice.org.uk/guidance/ng222/
- https://www.nice.org.uk/guidance/ng116/
- https://www.nice.org.uk/guidance/cg113/
- https://mentalhealth.racgp.org.au/info/detail/8a218292-d2d3-47c0-b8a8-43ab7eddeb04/gp-mental-health-treatment
- https://mbsonline.gov.au/internet/mbsonline/publishing.nsf/650f3eec0dfb990fca25692100069854/a6bbccd4e1519234ca258d0f00120c7e/$FILE/PDF%20Version%20-%20MBS%20changes%20to%20the%20Better%20Access%20Initiative.pdf

## Verification
- 19 automated tests passed, including two-year currency boundary, chunk overlap/page retention, unknown/missing citation rejection, blank model diagnosis and no-match citation rejection.
- Signed-in temporary test administrator imported a synthetic PDF three times; reload showed preserved historical editions and one current edition. Import events read back in the existing audit trail.
- Signed-in temporary clinician created a synthetic client, recorded synthetic AI consent, processed the narrative, generated citation-bound notes, verified the diagnosis field remained blank, edited notes and downloaded the unsigned PDF.
- PDF text confirmed the clinician edit, guideline citation, MBS references and unsigned notice.
- No-match guideline state verified through live model generation. Mobile draft input measured 292px within a 390px viewport.
- Synthetic guideline import fixtures were retired from retrieval after testing; immutable source/audit history retained.
- Latest app check reported build OK.

## Main changed files
- `AGENTS.md`, `roadmap.md`, dependency manifest/lock
- `src/lib/guidelines.ts`
- `supabase/functions/_shared/guideline-rules.ts`
- `supabase/functions/_shared/ai-gateway/models.d.ts` (generated)
- `tests/guidelines.test.ts`
- `src/components/guidelines/GuidelineBasis.tsx`
- `src/components/governance/GuidelineLibrary.tsx`
- `src/components/AdminDashboard.tsx`
- `src/components/TreatmentPlanSuggestions.tsx`
- `src/lib/treatmentPlanPdfExport.ts`
- `src/lib/caseSummaryPdfExport.ts`
- `supabase/functions/generate-treatment-plan/index.ts`
- `supabase/functions/health-check/index.ts` (compatible dependency import)
- Applied database changes `0007`–`0009`, their generated metadata and regenerated client types

Earlier Batch 7 official terminology and externally hosted email/registry wording blockers remain outside this batch.