# Research-use and regulatory notice audit

## Scope and result

This is a presentation-only pass. No screening scores, ATS categories, crisis pathways, referral logic, language bundles, consent logic, AI prompts, database rules or sign-off enforcement were changed. Batch 9 remains separate; Batches 10 and 11 are deferred.

- Every route inherits a non-dismissible synthetic-data/not-for-clinical-use banner and an accessible research-use/regulatory notice button. The banner wraps on small screens instead of truncating the warning.
- Demonstration entry and About use the same expanded limitations: invented scenarios only, no real client information, no diagnosis/triage/treatment selection/patient monitoring/emergency use, uncalibrated confidence, translation errors, and clinician review.
- Notices explicitly state regulatory status is unassessed and **do not claim TGA approval, ARTG inclusion, exclusion or exemption**. The earlier unsupported About/README status assertions were removed.
- Emergency wording states this is not a monitored emergency service; use 000 for immediate danger in Australia, or local emergency services elsewhere.
- All four PDF generators inherit regulatory and prohibited-use warnings on every page through the shared watermark. Existing provenance remains intact. Browser print gets the same short warning; the separate offline print window carries the full notices.
- Footer warning and offline presentation labels are aligned with research use, without altering rule outputs.
- Exact prototype description, Acknowledgement of Country, language bundles, idiom notice, FHIR resource structure and identifiers, audit trail, and developer credit remain unchanged.

## Regulatory evidence and limitations

Official TGA guidance retrieved on 6 December 2026:

- [Clinical decision support system software regulation](https://www.tga.gov.au/resources/guidance/understanding-clinical-decision-support-system-software-regulation), showing an update dated 10 November 2026.
- [Software-based medical device exclusions](https://www.tga.gov.au/products/medical-devices/software-and-artificial-intelligence-ai/overview/software-based-medical-device-exclusions): every function of a multifunction product must meet exclusion conditions.
- [How software-based medical devices are regulated](https://www.tga.gov.au/resources/guidance/understanding-how-we-regulate-software-based-medical-devices): intended purpose determines regulatory status; inclusion is required before supply unless a relevant exclusion or exemption applies.

These sources do not establish Aperta's classification or that the November update changed the relevant legislation. **Excluded and exempt are different categories**; exempt medical devices can still have obligations. Renaming decision-support functions, disclaimers, deterministic rules and clinician review do not by themselves resolve classification.

Existing screening interpretation, ATS/triage, crisis/referral outputs and care-note functions remain enabled for demonstration. Some reference/help text and stored rule outputs still use operational clinical wording. The shared warnings do not neutralise those functions. Formal, function-by-function regulatory assessment and potentially restricting functions are needed before any real clinical supply or use; this pass is not legal clearance or a clinical release.

Hosted authentication emails, versioned registry prompts, historical migrations/seeds, cached social image pixels and translated self-assessment text were not rewritten. No new email compliance claim is made. English regulatory notices are available everywhere, but this does not establish comprehension or end-to-end evaluation in all 18 languages.

## Verification

- Existing automated suite: 34 tests pass, 0 fail; no clinical rule changed.
- Browser: notice opened on demonstration entry; notice button visible on sign-in, self-assessment, follow-up, password reset and not-found pages. Mobile banner and dialog checked at 390px; warning fully readable, no horizontal overflow, no page errors.
- Browser-print PDF captured and inspected; regulatory and prohibited-use notices visible.
- Shared PDF watermark executed on a two-page synthetic document; extracted text confirms both new warnings on each page. All four PDF generators call this same helper. Separate offline print reviewed in source, not independently printed in a signed-in session. No real patient data used.

## Changed files

- `AGENTS.md`
- `README.md`
- `roadmap.md`
- `docs/research-use-regulatory-audit.md`
- `src/components/AboutDialog.tsx`
- `src/components/Footer.tsx`
- `src/components/PilotBanner.tsx`
- `src/components/PrototypeLimitations.tsx`
- `src/components/offline/OfflineTriageCard.tsx`
- `src/index.css`
- `src/lib/pilot.ts`
- `src/lib/researchPositioning.ts`