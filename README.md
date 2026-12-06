# Aperta Health — clinician-governed AI documentation-support prototype

**Live demonstration:** [aperta-health-au.lovable.app](https://aperta-health-au.lovable.app/)

Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It supports documentation and review; it does **not** diagnose, make autonomous clinical decisions or replace a qualified clinician.

> **Status:** research prototype using synthetic data only. Not supplied for clinical use. Regulatory status has not been formally assessed; no TGA approval, ARTG inclusion, exclusion or exemption is claimed. Research-use wording and clinician review do not establish regulatory compliance.

Use invented scenarios only, never real client information. Outputs must not be used for diagnosis, triage, treatment selection, patient monitoring or emergency response. This prototype is not an emergency service and is not monitored for emergencies; in Australia call 000 for immediate danger, or contact local emergency services elsewhere.

Before clinical supply or use, assess the intended purpose and every software function against the applicable legislation. TGA guidance distinguishes **excluded** software from **exempt medical devices**; an exemption can still carry regulatory obligations. See the [official guidance](https://www.tga.gov.au/resources/guidance/understanding-clinical-decision-support-system-software-regulation) and the [notice audit](docs/research-use-regulatory-audit.md).

## Documentation

- [Design paper: *Keeping the patient's words: design of Aperta Health* — concept record](https://doi.org/10.5281/zenodo.23423485) · [version record](https://doi.org/10.5281/zenodo.23423486)
- [Project roadmap](roadmap.md)
- [Release-readiness and safety notes](docs/release-readiness-2026-12-02.md)
- [Source code](https://github.com/wmchikwanha/aperta-health-au-aug)

## Safety and governance design

- **Deterministic rules engine:** screening scores and crisis triggers are versioned and kept separate from the language model.
- **Clinician sign-off:** every AI output requires review; overrides require a reason and are stored with a diff.
- **Cultural-safety flags:** idioms of distress can carry “do-not-pathologise” flags. The current entries are provisional and have not been reviewed by an expert panel.
- **Input and output guards:** multilingual prompt-injection checks, identifier scrubbing before AI calls, schema validation and fail-safe messaging.
- **Auditability:** an append-only audit trail records AI generations, approvals and data changes.
- **Monitoring:** planned and implemented monitoring includes language-drift metrics, regression and red-team testing, and alerts for crisis-pathway or AI failures.

These safeguards do not establish clinical validity, regulatory authorisation, cybersecurity certification, privacy compliance, effectiveness, diagnostic accuracy, cultural validity or readiness for unsupervised patient care. Any future real-person use would require formal clinical, privacy, security, cultural-safety and regulatory assessment.

## Build status

Batch 7 clinician code entry and terminology review are implemented with unverified demonstration candidates. Official release import and edition verification remain open. See the [roadmap](roadmap.md) and [release-readiness notes](docs/release-readiness-2026-12-02.md) for current limitations and next controlled work.

## Development

Built with [Lovable](https://lovable.dev) using Vite, React, TypeScript and Supabase edge functions.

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
