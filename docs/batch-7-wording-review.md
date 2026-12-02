# Batch 7 and research-prototype wording review

## Delivered and verified

- Exact research-prototype description on demonstration entry, sign-in, About, workspace header, metadata and manifest.
- Exact research-prototype banner and demonstration PDF watermark.
- Landing and About “What this prototype is not” sections.
- Clinician-entered diagnosis and ICD-10-AM reference-code search replace AI diagnosis output. Unsigned historical AI diagnosis drafts are not displayed; records and audit history are not deleted.
- Provisional terminology search and idiom mapping submissions, incorrect-mapping flags and review queue in Admin → Terminology and the clinician coding panel.
- Deployed `validate-icd-code` reports local matches as **unverified**, never officially validated. Exact-code safeguards reject neighbouring-code substitutions.
- Confidence labels disclose self-reporting, no calibration and no accuracy claim. Care-plan headings describe draft notes for clinician editing.
- Preserved Acknowledgement of Country, 18-language self-assessment, FHIR sandbox structure/resources, audit trail and “Developed by Walter C” credit. The sandbox inherits the updated shared watermark; its coding/tag identifiers were not changed.

### Checks

- 12 targeted safeguards/scoring tests passed; current preview compilation reports success.
- Existing demonstration psychiatrist: synthetic narrative processed, clinician-entered text saved with F41.1 reference code and read back through the patient profile. No AI diagnosis generator appeared; no browser runtime errors.
- Existing demonstration administrator: terminology search, provisional submission, rejection and reload readback passed; live code-lookup returned `unverified_demonstration_candidate`, `valid: false` for F41.1.
- These checks used shared synthetic demonstration accounts, not the requesting user's account.
- **Separate anomaly:** the narrative explicitly said no self-harm thoughts, but processing raised an active-suicidality flag. This is not a terminology/wording change and was not silently altered; it needs a dedicated rules/extraction review before any safety claims.

## Batch 7 limitations

The original brief called ICD-10-AM Twelfth Edition “2024” and assumed SNOMED CT-AU August 2026 was verified. Official IHACPA dates are Twelfth Edition effective July 2022–June 2025; Thirteenth Edition effective July 2025. An August 2026 SNOMED CT-AU release was not independently verified.

68 starter SNOMED/crosswalk candidates were added during the early Batch 7 work, then marked inactive/unverified; 61 crosswalk entries are also unverified/unmapped. They are **not** an official clinical code catalogue and must not be treated as clinically reliable. Approximately 200 verified mappings, authoritative release import, monthly server-cache invalidation and verified primary SNOMED FHIR coding are not complete. Official/licensed terminology data and its release verification are required. FHIR sandbox coding was also preserved under the later explicit request.

Authoritative sources:
- https://www.healthterminologies.gov.au/category/news-and-events/
- https://www.ihacpa.gov.au/health-care/classification/icd-10-amachiacs

## Old wording retained intentionally or not verified

1. **Machine identifiers / historical data** remain unchanged: `pilot_config`, `pilot_mode`, `pilot_version`, `pilotExportMeta().pilot`, `PILOT_NOTICE`, `PILOT_WATERMARK`, import filenames and `patient-diagnostics-*`; renaming them would change data/contracts rather than wording.
2. **Confidence storage/calculation**: `calibrated_confidence` remains in `supabase/functions/_shared/ai-registry.ts`, `compute-drift-metrics/index.ts`, `ModelGovernance.tsx`, generated types and historical migrations. The existing transformed/aggregated calculation is unchanged; it is not a statistically calibrated accuracy measure. UI labels now explicitly disclaim calibration/accuracy.
3. **Idiom data enums** `validated`, `unvalidated`, `panel_reviewed` and `validated_by` remain in `src/lib/culturalIdioms.ts`, generated types and database/migration examples; no expert review is claimed in the library description.
4. **Preserved self-assessment translation comments**: “validated translation” remains only in line-3 comments of `src/lib/i18n/selfAssess/{am,ar,fa,my,sw,ta,ur,vi}.ts`, left unchanged to respect the explicit self-assessment exclusion.
5. **Preserved FHIR sandbox identifiers**: `src/lib/fhir/sampleBundle.ts` retains machine tag `code: "pilot"` and its `PILOT_WATERMARK` import. `sampleNarratives.ts` retains the comment “Curated sample CALD narratives”; this describes sample selection, not clinician validation. No FHIR resource/coding rewrite was made.
6. **Historical migrations and seeds** under `supabase/migrations` and `drizzle/migrations` retain old terms and defaults (including the earlier terminology migration's unverified edition strings). They were searched, not rewritten. New clinician saves explicitly use unverified-demonstration provenance instead of those defaults.
7. **Versioned live AI registry / external hosted email templates** were not reworded or rehashed. Editing archived prompts/safety preambles would affect behaviour and version integrity, outside the wording-only request. Source appointment-reminder copy was updated, but no hosted email-template settings were read or changed; email coverage is unverified.
8. The generated social preview **image pixels** were not altered. Static social title/description metadata was updated. Previously cached previews may continue to show old text until refreshed by the receiving service.
9. `src/pages/PatientIntake.tsx` retains existing consent text “support clinical decision-making”; this is consent wording, not the listed “decision support” phrase, and was not changed silently.
10. Existing clinical scoring, triage/risk rules, Ask AI behaviour, medication safeguards, record-signoff implementation and care-plan generation logic are unchanged. This was a positioning pass plus the explicitly requested diagnosis-entry change, not a claim that all existing behaviour was rearchitected. The statement about sign-off is wording, not a newly implemented enforcement mechanism.

## Files changed across this continued request

`bun.lock` and `package.json` include platform dependency bookkeeping from the earlier continuation; generated database types and the terminology migration came from the early Batch 7 schema step, not the later wording-only pass.

- `AGENTS.md`
- `README.md`
- `bun.lock`
- `docs/batch-7-wording-review.md`
- `docs/idiom-rag-architecture.md`
- `docs/ui-redesign-wireframes.html`
- `drizzle/migrations/0006_terminology_layer.sql`
- `index.html`
- `package.json`
- `public/manifest.webmanifest`
- `roadmap.md`
- `src/components/AboutDialog.tsx`
- `src/components/AdminDashboard.tsx`
- `src/components/AppointmentScheduler.tsx`
- `src/components/ClinicalAbstract.tsx`
- `src/components/DemoScenarios.tsx`
- `src/components/FacilityDashboard.tsx`
- `src/components/HelpCentre.tsx`
- `src/components/IdiomSubmissionDialog.tsx`
- `src/components/OfflineBanner.tsx`
- `src/components/OnboardingTour.tsx`
- `src/components/PatientHub.tsx`
- `src/components/PatientProfile.tsx`
- `src/components/PilotBanner.tsx`
- `src/components/PrototypeLimitations.tsx`
- `src/components/TreatmentPlanSuggestions.tsx`
- `src/components/diagnosis/AIDiagnosticSuggestions.tsx`
- `src/components/diagnosis/DiagnosisCodeSelector.tsx`
- `src/components/diagnosis/DiagnosticFormulation.tsx`
- `src/components/governance/AIConfidencePanel.tsx`
- `src/components/governance/ConcordancePanel.tsx`
- `src/components/governance/ModelGovernance.tsx`
- `src/components/governance/SafetyMonitor.tsx`
- `src/components/governance/TerminologyCuration.tsx`
- `src/components/offline/ProvenanceBadge.tsx`
- `src/components/screening/HTQ4Form.tsx`
- `src/components/screening/RHS15Form.tsx`
- `src/integrations/supabase/types.ts`
- `src/lib/caseSummaryPdfExport.ts`
- `src/lib/culturalIdioms.ts`
- `src/lib/diagnosis/clinicianEntry.ts`
- `src/lib/firstaid/crisisProtocols.ts`
- `src/lib/pdfExport.ts`
- `src/lib/permissions.ts`
- `src/lib/pilot.ts`
- `src/lib/referrals/tortureTraumaServices.ts`
- `src/lib/researchPositioning.ts`
- `src/lib/screening/refugeeScreening.ts`
- `src/lib/treatmentPlanPdfExport.ts`
- `src/pages/Auth.tsx`
- `src/pages/DemoEntry.tsx`
- `src/pages/FacilityOnboarding.tsx`
- `src/pages/Index.tsx`
- `supabase/functions/_shared/terminology.ts`
- `supabase/functions/generate-treatment-plan/index.ts`
- `supabase/functions/send-appointment-reminder/index.ts`
- `supabase/functions/suggest-diagnosis/index.ts`
- `supabase/functions/validate-icd-code/index.ts`
- `tests/clinician-entry.test.ts`
- `tests/terminology.test.ts`

Removed/moved test: `src/lib/diagnosis/clinicianEntry.test.ts` moved to `tests/clinician-entry.test.ts` so the browser app does not compile Bun test imports.

Persistent project memory updated: `mem://product/research-positioning` and `mem://index.md`.
