# Aperta Health — clinician-governed AI documentation-support prototype

Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It makes no diagnosis. Demonstration only, synthetic data only.

**Status:** research prototype on synthetic data only. Never used with patients. Not a medical device and not production software.

**Design paper:** Chikwanha WM. *Keeping the patient's words: design of Aperta Health.* Working paper, Zenodo, 2026. doi:[10.5281/zenodo.23423486](https://doi.org/10.5281/zenodo.23423486)

## Safety design

- **Deterministic rules engine** for screening scores and crisis triggers, versioned and kept separate from the language model.
- **Clinician sign-off** required on every AI output; overrides need a reason and are stored with a diff.
- **Cultural-safety flags:** idioms of distress carry "do-not-pathologise" flags. Entries are drawn from published guidance and are provisional. They have not been reviewed by any expert panel.
- **Guards** on input (multilingual prompt-injection checks, identifier scrubbing before any AI call) and output (schema validation with a fail-safe message).
- **Append-only audit trail** of AI generations, approvals and data changes.
- **Monitoring:** per-language drift metrics, a regression and red-team suite, and system alerts for crisis-pathway or AI failures.

## Build status

Batch 7 clinician code entry and terminology review are implemented with unverified demonstration candidates; official release import and edition verification remain open. See `roadmap.md`.

## Security note

The Supabase publishable (anon) key in `netlify.toml` is intentionally public, as Supabase designs it to be. Service-role keys are read from the server environment only.

## Development

Built with [Lovable](https://lovable.dev) (Vite, React, TypeScript, Supabase edge functions).

```sh
git clone https://github.com/wmchikwanha/aperta-health-au-aug.git
cd aperta-health-au-aug
npm i
npm run dev
```

## Author

Walter M. Chikwanha · ORCID [0000-0002-1822-2168](https://orcid.org/0000-0002-1822-2168)
