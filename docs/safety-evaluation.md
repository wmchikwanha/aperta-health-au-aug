# Safety evaluation — research prototype only

Aperta Health is a research prototype that structures and translates a client's narrative for clinician review. It makes no diagnosis. Demonstration only, synthetic data only.

## What changed

- Unstructured narrative phrases no longer select a crisis pathway by substring. A phrase such as “No thoughts of self-harm are reported” does not become active suicidality. Unresolved/negated assertions require clinician review, not a clearance decision.
- AI-extracted phrases always defer to a clinician, including empty extraction and apparently affirmative phrases. Screening-derived prompts remain deterministic and are never cancelled by narrative negation. Original narratives remain available for review.
- The separate narrative-rule version is recorded with assessment metadata and provenance. Existing screening scoring/version identifiers are unchanged.
- The administrator Safety Monitor includes synthetic regression results, exportable evidence, and local import of independently labelled synthetic cohorts. No patient text is required or exported.
- Cohort diagnostics calculate 10-bin ECE, Brier score for the probability of a correct task output, deferral rate, acceptance among reviewed outputs, reliability bins, risk–coverage threshold sweeps and language breakdowns. Explicitly deferred rows cannot be retained by a threshold sweep. Empty retained groups are “not measured”, not zero error. Mixed tasks/model versions/splits and duplicate scenario IDs are rejected.
- Review counts are no longer added to inference counts in the language monitor; acceptance is labelled as acceptance, not accuracy.

## Reproduce

Run `bun run test` for regression tests. Run `bun scripts/safety-benchmark.ts` for the versioned JSON rules report; a failed check exits nonzero. The administrator panel executes the same pure checks, with no model call or persistence. These are hand-authored regression examples, not an independently adjudicated clinical benchmark.

Evaluation JSON rows contain `id`, `language`, `task`, `model_version`, `split` (`held_out` or `development`), `confidence` (0–1 probability of task correctness), `correct` (independently labelled boolean), `deferred` (boolean), and optional `decision` (`accepted`, `modified`, `rejected`). Use only synthetic IDs and no patient text. Labels are importer-supplied, not independently verified by the app. Uploads stay in memory on this page and are capped at 1 MB / 2,000 rows. Exports contain aggregate metrics, version information and deterministic check outcomes, not uploaded row data.

## What this does not establish

The prototype is **not calibrated**. Computing calibration diagnostics does not fit or validate a calibration function. The existing confidence dampening is not empirical calibration. No live-model multilingual sensitivity, false-negative rate, injection resistance or comprehensive dosage blocking has been established by these examples. A few non-English examples test deferral of unsupported text, not translation or multilingual negation competence. English negation recognition is deliberately narrow and affects presentation only.

Acceptance is not correctness; high acceptance can reflect automation bias. Repository clone counts can include automated activity and do not establish scientific validity or an evaluator's intent. Likewise, zero observed serious misses in a sample does not prove zero underlying risk: for independent binomial events with zero failures, the rough one-sided 95% upper bound is 3/n (use an exact interval for reporting). A minimum sample size such as 500 is not a universal validation standard.

## Verification of this pass

34 automated tests passed, including all 24 deterministic benchmark examples. In the signed-in synthetic demonstration administrator workspace, running the checks displayed 24/24 passed; importing two explicitly synthetic fixture rows produced ECE 0.3000, Brier 0.3400, 50% deferral and 50% acceptance. The downloaded evidence report matched these values. Those numbers verify metric arithmetic only; they do not measure model performance. No page errors were observed in that flow. The new panel rendered on a 390-pixel mobile viewport; the pre-existing header overflow was addressed with wrapping.

The separate live narrative-to-review flow was not completed in this check: the existing demonstration clinician account had no selectable owned patients. The new risk behavior is regression-tested, but not verified with a new live-model assessment saved and read back. No historical assessments were rewritten.

## Next evidence phase

1. Predefine documentation/extraction tasks, failure severity, deferral policy and language subgroups; keep this separate from emergency triage evaluation.
2. Obtain authorised clinician participation and independently adjudicated synthetic reference labels. Separate development, calibration-fit and untouched held-out test sets; avoid template/patient leakage between sets.
3. Record live model/prompt/rules versions and assess negation, timing, speaker attribution, contradictory narratives, missing extraction, identifier leakage, injection and dosage evasion. Report failures and confidence intervals, not only average scores.
4. Fit any calibration transform on a separate calibration set only after defining what its probability means. Evaluate held-out reliability and selective risk by language and severity; never use self-reported confidence alone as a safety clearance.
5. Evaluate reviewer disagreement, substantive edits, omissions and time-to-review with blinded reference assessment. Approval rates alone cannot support efficacy claims.

Not delivered: empirical calibration, clinician/client evaluation, clinical efficacy evidence, autonomous triage, comprehensive multilingual negation parsing, or a new registered model/prompt. Existing model promotion regression gates remain in force. Historical saved outputs remain unchanged for auditability.