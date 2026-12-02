# Aperta Health AU — release-readiness record

**Snapshot date:** 2 December 2026  
**Repository:** `wmchikwanha/aperta-health-au-aug`  
**Baseline:** `65283d2` (`main`)

## Scope of this update

This update aligns the live repository with the current Australian research-prototype positioning and the attached comprehensive technical/clinical description. Historical database migrations are preserved because they are immutable provenance and may contain earlier product, jurisdiction, or consent terminology. Current source and active documentation must not carry those stale live references.

The repository now has explicit, reproducible quality commands:

- `npm run typecheck` runs TypeScript compilation with no emit;
- `npm test` runs the Bun test suites used by the client and shared clinical safeguards;
- `npm run acceptance` runs the Australian-transition sweep; and
- `npm run quality` runs type-checking, production build, and the acceptance sweep.

GitHub Actions now runs the type-check, Bun tests, acceptance sweep, and production build on pushes to `main` and pull requests. Bun is provisioned explicitly in CI because it is the test runtime used by the existing suites.

## Evidence at this snapshot

- TypeScript application check: **passes** locally.
- Production build: **passes** locally.
- Australian-transition sweep: **passes** after excluding immutable historical migrations and removing stale live wording.
- Bun tests: **not runnable in this sandbox because Bun is not installed**; CI provisions Bun and is the authoritative execution environment for these tests.
- ESLint: **still fails** on existing broad `any` usage and related issues. This remains an open engineering-quality item and is not represented as resolved by this update.

## Safety and clinical boundary

These engineering gates do not establish clinical validity, regulatory authorisation, cybersecurity certification, privacy compliance, effectiveness, diagnostic accuracy, cultural validity, or readiness for unsupervised patient care. Aperta remains a synthetic-data research prototype for supervised stakeholder review and controlled technical/clinical validation planning.

## Next controlled work

1. Establish one authoritative migration and release process and test migrations from a clean database.
2. Resolve the ESLint debt in clinical and governance paths without weakening safety rules.
3. Add deployed-stack negative RLS/role tests and end-to-end tests for consent refusal, patient switching, crisis escalation, referral receipt, offline recovery, and export access.
4. Complete the clinical safety case, privacy/data-flow review, processor and cross-border assessments, and representative validation protocol before any real-person production use.
