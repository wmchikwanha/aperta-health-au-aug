# Batch 9 — research-only safeguarding and escalation simulation

## What to build

- Add a **Batch 9 Simulation** workspace under administrator governance, using fixed invented scenarios only. It accepts no patient identifiers, free-text narratives or real contact details and never links to patient records.
- Provide synthetic safeguarding disclosures, simulated confidentiality/guardian checks, a closure gate until a simulated safeguarding action is recorded, capacity-and-consent prompts, an eight-domain SEWB overlay and do-not-pathologise guidance.
- Use the existing TypeScript scoring engine to display review prompts for PHQ-9 item 9 ≥1, PSQ ≥3 and PCL-5 ≥33. They are not triage or clinical decisions; narrative AI is not called.
- Add a controlled simulation clock with 15-minute checks, a capped role chain, acknowledgement/referral/follow-up tracking, after-hours scenarios and timing metrics. Advancing the clock creates simulation events only—not live notifications, calls, bookings or referrals.
- Simulate open/restricted/closed facility capacity and human-recorded crisis/routine overrides, plus a five-session bicultural-worker extension with a simulated psychiatrist approval and fixed rationale.
- Show Australian resource references with source/verification status and a 90-day freshness rule; unverified/stale resources are hidden from the simulated client view. Provide a manual TIS booking rehearsal for low-ASR languages, not an integration.
- Save isolated simulation runs and immutable event history, with server-enforced administrator access and synthetic-only data. Export labelled simulation evidence without identifiers.

## Verification

- Add concrete boundary tests for screening triggers, 15-minute escalation/caps, follow-up, resource age, safeguarding closure, minor consent, facility capacity and simulated extension permissions.
- Run the existing suite and a signed-in synthetic run: create, advance time, acknowledge, record simulated referral, resolve gates, close, reload and export. Check mobile layout and offline deterministic previews.

## Scope limits

This adapts Batch 9 rather than activating its clinical operations. No real-patient schema/consent changes, actual emergency contacts, production cron, real notifications, referral delivery, automatic clinical decisions or changes to the 18-language self-assessment. Simulated role selections are rehearsal roles, not clinical authorisations. Formal regulatory, safeguarding and cultural review remains necessary before any real use; Batches 10 and 11 are deferred.

## Technical approach

Keep scenario inputs, pure simulation rules and UI separate from clinical modules; use isolated `simulation_*` tables with explicit grants/RLS and an atomic event-recording RPC. Existing screening functions remain unchanged. No AI calls or external delivery services.