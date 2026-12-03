# Batch Roadmap

- [x] Batch 0 — pilot hardening and synthetic-data safeguards
- [x] Batch 1 — deterministic clinical rules engine, crisis routing, versioned screening records, extraction-only narrative AI, locked mhGAP selection, and dosage rejection
- [x] Batch 2 — AI model lifecycle registry, DB safety preamble, model cards, regression gate, confidence + overrides, per-language drift
- [x] Batch 3 — multilingual injection guard, output validation + fail-safe, dosage block, cultural-safety flags, public endpoint rate limits, AI incidents + red-team regression
- [x] Batch 4 — identifier scrubbing before AI, PII warning on patient fields, APP register, sub-processor + DPA records, daily retention, multilingual AI consent gate
- [x] Batch 5 — FHIR AI provenance tags + PDF footer, ai_reviews with required override reason + diff, concordance dashboard + hashed research CSV, reasoning trace, uncertainty banners, idiom attribution
- [x] Batch 6 — system health dashboard + health endpoint, system_alerts (crisis-pathway failure, AI/translation failure, degraded service), client error log + error boundary, safety monitor with 18-language heatmap and digest, PHQ-9/GAD-7 reliable-change deterioration alerts + sparklines, audit analytics + CSV
- [x] Batch 7 demonstration coding — clinician entry and exact code search; provisional terminology search, flag/submission/review queue; fail-closed validation endpoint
- [ ] Batch 7 authoritative terminology — blocked by official SNOMED CT-AU release access and licensed ICD-10-AM crosswalk data; ~200 verified mappings, monthly cache and primary SNOMED FHIR coding remain deferred (FHIR sandbox preserved as requested)
- [x] Research-prototype wording pass — app, metadata, exports and About; clinician-entry replacement; file/exception report
- [ ] Hosted email and registry wording — blocked by access to externally configured email templates and versioned registry text; source reminder wording updated, historical seed/migration text preserved
- [ ] Batch 8 — versioned guideline library, searchable document chunks, citation-bound draft notes, currency warnings, administration, retrieval audit and MHTP documentation references (no billing or treatment recommendation claims)