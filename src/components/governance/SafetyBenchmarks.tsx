import { useState } from "react";
import { Download, Play, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { evaluateCohort, parseEvaluation, runSafetyBenchmark, type EvaluationRow } from "@/lib/safetyEvaluation";

const format = (value: number | null) => value === null ? "Not measured" : `${(value * 100).toFixed(1)}%`;
function download(name: string, data: unknown) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }));
  const link = document.createElement("a"); link.href = url; link.download = name; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function SafetyBenchmarks() {
  const [benchmark, setBenchmark] = useState<ReturnType<typeof runSafetyBenchmark> | null>(null);
  const [rows, setRows] = useState<EvaluationRow[]>([]);
  const [confirmed, setConfirmed] = useState(false);
  const [error, setError] = useState("");
  const metrics = rows.length ? evaluateCohort(rows) : null;
  const languages = [...new Set(rows.map(row => row.language))];
  const report = () => ({ generatedAt: new Date().toISOString(), scope: "Synthetic research only. No clinical validation or fitted calibration. Labels supplied by importer; not independently verified by this app.", benchmark, cohort: rows[0] ? { task: rows[0].task, model_version: rows[0].model_version, split: rows[0].split } : null, metrics, byLanguage: languages.map(language => ({ language, ...evaluateCohort(rows.filter(row => row.language === language)) })) });
  const upload = async (file: File | undefined) => {
    setRows([]); setError("");
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error("Evaluation file must be at most 1 MB.");
      setRows(parseEvaluation(JSON.parse(await file.text())));
    } catch (e) { setError(e instanceof Error ? e.message : "Evaluation file could not be read."); }
  };
  return (
    <section className="space-y-5 border-t pt-6">
      <div className="flex flex-wrap justify-between gap-3 items-center">
        <div><h2 className="text-lg font-semibold">Safety &amp; evaluation benchmarks</h2><p className="text-sm text-muted-foreground">Research evidence · synthetic scenarios only</p></div>
        <Badge variant="outline">Not calibrated · not clinically evaluated</Badge>
      </div>
      <Alert><AlertTitle>Evidence boundary</AlertTitle><AlertDescription>Passing regression examples does not establish efficacy, clinical safety or multilingual accuracy. These checks exercise deterministic rules, not the live language model. Clinician acceptance is not correctness. No observed failures does not prove zero risk.</AlertDescription></Alert>
      <div className="flex flex-wrap gap-2">
        <Button onClick={() => setBenchmark(runSafetyBenchmark())}><Play className="mr-2 h-4 w-4" />Run synthetic checks</Button>
        <Button variant="outline" disabled={!benchmark && !metrics} onClick={() => download("aperta-safety-evaluation.json", report())}><Download className="mr-2 h-4 w-4" />Export evidence</Button>
      </div>
      {benchmark && <>
        <div className="flex gap-2 flex-wrap items-center"><strong>{benchmark.checks.filter(check => check.passed).length}/{benchmark.checks.length} checks passed</strong><Badge variant="outline">{benchmark.version}</Badge><span className="text-xs text-muted-foreground">{benchmark.narrativeVersion}</span></div>
        <div className="overflow-x-auto max-h-80"><table className="w-full text-sm"><thead><tr className="border-b text-left"><th className="p-2">Check</th><th className="p-2">Expected</th><th className="p-2">Observed</th><th className="p-2">Result</th></tr></thead><tbody>{benchmark.checks.map(check => <tr className="border-b" key={check.id}><td className="p-2">{check.id}<span className="block text-xs text-muted-foreground">{check.category}</span></td><td className="p-2 font-mono text-xs break-all">{check.expected}</td><td className="p-2 font-mono text-xs break-all">{check.actual}</td><td className={check.passed ? "p-2" : "p-2 text-destructive"}>{check.passed ? "Pass" : "FAIL"}</td></tr>)}</tbody></table></div>
      </>}
      <div className="space-y-3 border-t pt-5">
        <h3 className="font-semibold">Labelled synthetic cohort</h3>
        <p className="text-sm text-muted-foreground">Calibration diagnostics require correctness labels for a defined task and model version. Imported labels are not independently verified. No calibration is fitted or applied. Results remain local to this page.</p>
        <label className="flex gap-2 items-start text-sm"><Checkbox checked={confirmed} onCheckedChange={value => { setConfirmed(value === true); setRows([]); }} />Synthetic data only; correctness labels were assessed independently of confidence and review acceptance.</label>
        <div className="flex gap-2 flex-wrap items-center">
          <Upload className="h-4 w-4 text-muted-foreground" /><input aria-label="Import labelled synthetic evaluation" type="file" accept="application/json,.json" disabled={!confirmed} className="text-sm w-full max-w-sm min-w-0" onChange={e => { void upload(e.target.files?.[0]); e.target.value = ""; }} />
          <Button variant="outline" size="sm" onClick={() => download("synthetic-evaluation-schema.json", [{ id: "synthetic-001", language: "en", task: "fact-extraction", model_version: "replace-with-measured-version", split: "held_out", confidence: 0.8, correct: true, deferred: false, decision: "modified" }])}><Download className="mr-2 h-4 w-4" />Row schema</Button>
        </div>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        {!metrics && <p className="text-sm text-muted-foreground">ECE, Brier score, deferral and acceptance: not measured.</p>}
        {metrics && <>
          <p className="text-sm break-words">{rows[0]?.task} · {rows[0]?.model_version} · {rows[0]?.split} · n={metrics.n}</p>
          {rows[0]?.split !== "held_out" && <p className="text-sm text-destructive">Development data — not held-out evidence.</p>}
          <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            {[["ECE (10 bins)", metrics.ece?.toFixed(4)], ["Brier score", metrics.brier?.toFixed(4)], ["Deferral rate", format(metrics.deferralRate)], ["Acceptance among reviewed", format(metrics.acceptanceRate)]].map(([label, value]) => <div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="text-lg font-semibold">{value}</dd></div>)}
          </dl>
          <p className="text-sm text-muted-foreground">{metrics.accepted} accepted · {metrics.modified} modified · {metrics.rejected} rejected · {metrics.n - metrics.reviewed} unreviewed. Small or selected cohorts are not generalisable.</p>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="overflow-x-auto"><h4 className="font-medium mb-2">Reliability bins</h4><table className="w-full text-sm"><thead><tr className="text-left border-b"><th>Bin</th><th>n</th><th>Confidence</th><th>Correct</th></tr></thead><tbody>{metrics.bins.map(bin => <tr key={bin.lower} className="border-b"><td className="py-2">{bin.lower.toFixed(1)}–{bin.upper.toFixed(1)}</td><td>{bin.n}</td><td>{format(bin.confidence)}</td><td>{format(bin.accuracy)}</td></tr>)}</tbody></table></div>
            <div className="overflow-x-auto"><h4 className="font-medium mb-2">Risk–coverage threshold sweep</h4><table className="w-full text-sm"><thead><tr className="text-left border-b"><th>Threshold</th><th>Retained n</th><th>Coverage</th><th>Error</th></tr></thead><tbody>{metrics.riskCoverage.map(point => <tr key={point.threshold} className="border-b"><td className="py-2">{point.threshold.toFixed(1)}</td><td>{point.n}</td><td>{format(point.coverage)}</td><td>{format(point.errorRate)}</td></tr>)}</tbody></table></div>
          </div>
          <div className="overflow-x-auto"><h4 className="font-medium mb-2">Language breakdown</h4><table className="w-full text-sm"><thead><tr className="text-left border-b"><th>Language</th><th>n</th><th>ECE</th><th>Brier</th><th>Deferred</th></tr></thead><tbody>{languages.map(language => { const m = evaluateCohort(rows.filter(row => row.language === language)); return <tr key={language} className="border-b"><td className="py-2">{language}</td><td>{m.n}</td><td>{m.ece?.toFixed(4)}</td><td>{m.brier?.toFixed(4)}</td><td>{format(m.deferralRate)}</td></tr>; })}</tbody></table></div>
        </>}
      </div>
    </section>
  );
}