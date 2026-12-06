# Aperta Health — clinician-governed AI documentation-support prototype

**Live demonstration:** [aperta-health-au.lovable.app](https://aperta-health-au.lovable.app/)

Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It supports documentation and review; it does **not** diagnose, make autonomous clinical decisions or replace a qualified clinician.

> **Status:** research prototype using synthetic data only. Not supplied for clinical use. Regulatory status has not been formally assessed; no TGA approval, ARTG inclusion, exclusion or exemption is claimed. Research-use wording and clinician review do not establish regulatory compliance.

Use invented scenarios only, never real client information. Outputs must not be used for diagnosis, triage, treatment selection, patient monitoring or emergency response. This prototype is not an emergency service and is not monitored for emergencies; in Australia call 000 for immediate danger, or contact local emergency services elsewhere.

Before clinical supply or use, assess the intended purpose and every software function against the applicable legislation. Current TGA guidance distinguishes excluded software from exempt medical devices. Exempt software remains a medical device and can carry regulatory obligations; software that is neither excluded nor exempt may require ARTG inclusion before supply. The 1 November 2026 CDSS exemption amendment clarified the existing criteria; it did not determine Aperta's classification. See the [official CDSS guidance](https://www.tga.gov.au/resources/guidance/understanding-clinical-decision-support-system-software-regulation), the [software-regulation overview](https://www.tga.gov.au/resources/guidance/understanding-how-we-regulate-software-based-medical-devices), the [September 2026 amendment notice](https://www.tga.gov.au/news/news-articles/clinical-decision-support-system-exemption-amendments) and the [notice audit](docs/research-use-regulatory-audit.md).

## Documentation

- [Design paper: *Keeping the patient's words: design of Aperta Health* — concept record](https://doi.org/10.5281/zenodo.23423485) · [version record](https://doi.org/10.5281/zenodo.23423486)
- [Project roadmap](roadmap.md)
- [Release-readiness and safety notes](docs/release-readiness-2026-12-02.md)
- [Batch 8 guideline-library review](docs/batch-8-review.md)
- [Batch 9 research-only simulation review](docs/batch-9-simulation-review.md)
- [Research-use and regulatory notice audit](docs/research-use-regulatory-audit.md)
- [Source code](https://github.com/wmchikwanha/aperta-health-au-aug)

## Safety and governance design

- **Deterministic rules engine:** screening scores and crisis triggers are versioned and kept separate from the language model.
- **Clinician sign-off:** every AI output requires review; overrides require a reason and are stored with a diff.
- **Cultural-safety flags:** idioms of distress can carry “do-not-pathologise” flags. The current entries are provisional and have not been reviewed by an expert panel.
- **Input and output guards:** multilingual prompt-injection checks, identifier scrubbing before AI calls, schema validation and fail-safe messaging.
- **Auditability:** an append-only audit trail records AI generations, approvals and data changes.
- **Monitoring:** planned and implemented monitoring includes language-drift metrics, regression and red-team testing, and alerts for crisis-pathway or AI failures.
- **Regulatory-positioning controls:** shared research-use, synthetic-data, prohibited-use and regulatory notices are displayed across relevant pages and exports, with a link to current TGA software guidance. These controls communicate the evidence boundary; they do not determine regulatory status.

These safeguards do not establish clinical validity, regulatory authorisation, cybersecurity certification, privacy compliance, effectiveness, diagnostic accuracy, cultural validity or readiness for unsupervised patient care. Any future real-person use would require formal clinical, privacy, security, cultural-safety and regulatory assessment.

## Build status

Batches 0–7 provide the earlier pilot hardening, deterministic rules, AI governance, safety guards, provenance, audit and clinician-governed terminology demonstration layers. Batch 7 terminology entries remain provisional and unverified until authorised SNOMED CT-AU and ICD-10-AM source data and clinical curation are available.

### Batch 8 — guideline-library demonstration infrastructure

Batch 8 implements a versioned guideline source registry, searchable document chunks, page provenance, administrator import and supersession, recommendation-reference IDs, immutable retrieval audit records, citation-bound editable unsigned care notes, clinician-selected topics, blank clinician-only diagnosis fields, no-match notices, publication-age warnings and unsigned PDF warnings. It also adds MHTP documentation headings and MBS 2715/2717 reference notices without asserting billing eligibility or compliance.

This is documentation infrastructure, not treatment retrieval-augmented generation or a system-generated care recommendation. The full authorised guideline corpus is not yet imported. WHO and CG113 entries remain dated stubs excluded from retrieval; NICE entries contain labelled provisional documentation summaries rather than complete imported recommendations; and the requested RACGP 2024 edition remains unverified. Currency labels do not themselves prove that a source is current.

### Batch 9 — isolated research-only simulation layer

Batch 9 implements eleven fixed synthetic rehearsals covering safeguarding, minors and consent, confidentiality limits, capacity, cultural and social-emotional wellbeing context, after-hours review, low-ASR language assistance and session extension. It includes simulated referral/follow-up gates, virtual-clock SLA rehearsal, reference freshness filtering, immutable before/after evidence snapshots and de-identified JSON export. The service is administrator-only, contains no free-text patient narrative, makes no AI calls and is not connected to the clinical offline queue.

Batch 9 does **not** provide operational crisis tables, real emergency contacts, statutory safeguarding reporting, real notification escalation, bookings, referral delivery, production capacity enforcement or real patient ATSI fields. Role selectors are fictional rehearsal roles rather than permissions. The layer is research/demo functionality and does not establish clinical, safeguarding, cultural or multilingual validity.

## Regulatory and evidence boundary

The repository embeds a TGA/SaMD **regulatory-positioning and evidence-boundary update**, not a TGA classification decision. Source notices explicitly state that regulatory status has not been formally assessed and that no TGA approval, ARTG inclusion, exclusion or exemption is claimed. The current software still contains demonstration screening, risk, crisis/referral and care-note functions; notices and clinician review cannot neutralise those functions or settle their classification.

Before any clinical supply or use, the intended purpose and each software function must be assessed by appropriately qualified regulatory, clinical, safeguarding, privacy, security and cultural-safety reviewers. Passing synthetic tests, importing a guideline or displaying a disclaimer is not clinical validation, regulatory authorisation or production readiness.

## Development

Built with [Lovable](https://lovable.dev) using Vite, React, TypeScript and Supabase Edge Functions. The reviewed 6 December 2026 repository state is commit `f6645c7` and contains 380 tracked files, 221 `src` files, 17 first-level Supabase Edge Function directories, 46 Supabase migrations and 11 Drizzle migrations. These are repository measurements, not evidence of clinical readiness.

```sh
git clone https://github.com/wmchikwanha/aperta-health-au-aug.git
cd aperta-health-au-aug
npm i
npm run dev
```

For the available quality checks:

```sh
npm run quality
```

The Supabase publishable (anon) key in `netlify.toml` is intentionally public, as Supabase designs it to be. Service-role keys must remain in the server environment and must never be committed.

## Author

Walter M. Chikwanha · [professional portfolio](https://walter-m-chikwanha-au-professional-resume-portfolio.ai.studio/) · [ORCID 0000-0002-1822-2168](https://orcid.org/0000-0002-1822-2168)
