# Batch 9 — research-only simulation review

## Where to find it

Administrator workspace → Admin → Batch 9 Simulation.

The implementation follows the scoped plan in `.lovable/plan.md`. It adapts the operational Batch 9 brief into fixed invented rehearsals; it is not an implementation for clinical use.

## Delivered

- Eleven fixed synthetic scenarios covering screening boundaries, domestic/family violence, child and elder safeguarding, minor consent, cultural/SEWB context, after-hours review, low-ASR language assistance and a five-session extension.
- Shared unchanged screening calculations for PHQ-9, PSQ, PCL-5 and SEWB. Simulation output only presents review prompts. PCL-5 ≥33 is not treated as a diagnosis or automatic crisis designation; cultural identity and spiritual context alone generate no screening flag.
- Safeguarding action plus simulated referral required before closure. Minor guardian/consent, confidentiality limits, capacity review, interpreter rehearsal and session-extension gates apply where relevant.
- Virtual 15-minute SLA checks and three-step capped role-chain handovers, stopped by acknowledgement. Human-recorded simulated referral schedules a follow-up at 1,440 virtual minutes; overdue begins strictly after its due time. Simulation clock is limited to 30 days. These are rehearsal defaults, not clinical response standards.
- Open/restricted/closed fictional facilities with capacity checks and recorded fixed-rationale routine/crisis exceptions. Exceptions require a simulated reviewer; bicultural-worker role cannot record one. Only the simulated psychiatrist role approves the one-session extension.
- Manual TIS workflow rehearsal and interpreter-assist prompts for all ten low-ASR languages named in Batch 9.
- Resource references with official-source lookup dates and 90-day freshness filtering. Lifeline, 13YARN, 1800RESPECT, Suicide Call Back Service, Kids Helpline, 000 and TIS numbers were checked against the cited pages; STARTTS/Foundation House remain unverified and are hidden from the simulated client view.
- Isolated saved runs and immutable before/after event snapshots; atomic simulation-service commits also log to the existing audit trail without patient linkage. JSON export omits account, actor, run and patient identifiers.
- Administrator-only real access. Actual users remain administrators; role selectors are fictional rehearsal roles, not privileges or clinical permissions. Direct authenticated data writes are denied; the service authenticates, checks administrator role, recalculates the transition, verifies ownership and uses revision locking.
- No AI calls, real patient fields, free-text narratives, actual emergency contacts, production cron, notifications, bookings or referral delivery. Simulation controls are not connected to the clinical offline queue. Offline scores/reference preview remains available on an already loaded page; saving requires a connection.

## Verification

- **53 automated tests passed**, including 19 Batch 9 tests and the existing clinical/scoring regression suite.
- Temporary synthetic administrator: created a child-safeguarding run; attempted early closure and received missing-action/consent gates; advanced 15 minutes; acknowledged; recorded confidentiality, safeguarding, guardian and interpreter rehearsals; recorded a simulated referral; advanced to and beyond its follow-up boundary; observed overdue warning; recorded follow-up; closed; reloaded the closed state and exported 12 immutable snapshots.
- Switched to the cultural fixture and checked the eight-domain overlay, 13YARN reference and absence of a screening flag. Simulated client resource view hid unverified state resources. Offline preview retained deterministic output and disabled saving.
- Mobile at 390px: no horizontal overflow; inspected the simulation heading, boundary notice and controls. No browser page errors in the end-to-end check.
- Live service rejected free-text extra fields (400), unknown scenario (400), signed-out command (401) and direct authenticated record creation (403).
- Current app compilation reports success; simulation service deployed successfully. The earlier first-time tour and preview storage-key mismatch were handled only in temporary browser verification scripts, not by changing application auth.

## Limits and adaptations

This does **not** deliver operational crisis tables, actual contact storage, real notification escalation, statutory safeguarding reporting, guardian consent for real intake, patient ATSI fields, production facility-capacity enforcement or a real worker-cap override. Those were intentionally replaced by isolated simulation equivalents, not silently activated.

Existing clinical workflows outside this new simulation remain unchanged. The new simulation's isolation does not establish that the entire application's existing features are incapable of real use. Research notices remain in place; any future real supply/use needs formal function-by-function regulatory assessment and qualified clinical, safeguarding and cultural review. Passing synthetic tests does not establish clinical efficacy, calibration, cultural validity or multilingual end-to-end accuracy.

Simulated client freshness filtering is not applied to the unchanged 18-language self-assessment; its translation bundles, FHIR sandbox and patient workflows were preserved. No real contact details can be added here. Scripts are provisional rehearsal material, not legal advice or panel-approved cultural guidance.

Batches 10 and 11 are deferred. Existing authoritative terminology and full guideline corpus remain blocked on the authorised source material noted in the roadmap; hosted email/versioned registry wording remains separately unresolved.

## Reference sources checked on 6 December 2026

- https://www.lifeline.org.au/get-help/services/crisis-support
- https://www.mentalhealthcommission.gov.au/contacts
- https://www.mentalhealthcommission.gov.au/find-support
- https://www.tisnational.gov.au/en/Our-services/Language-services/Phone-interpreting

Source lookup does not certify live availability, service eligibility or successful calls.

## Main changed files

- `.lovable/plan.md`, `AGENTS.md`, `roadmap.md`, this report
- `src/components/AdminDashboard.tsx`
- `src/components/governance/Batch9Simulation.tsx`
- `src/lib/clinical-rules-engine.ts` (unchanged scoring kernels moved to shared source; client exports retained)
- `src/lib/simulation/rules.ts`, `src/lib/simulation/resources.ts`
- `supabase/functions/_shared/screening-kernels.ts`
- `supabase/functions/_shared/simulation-rules.ts`
- `supabase/functions/batch9-simulation/index.ts`
- `tests/batch9-simulation.test.ts`
- Tool-generated `drizzle/migrations/0010_batch9_research_simulation.sql` and migration metadata; generated database types