import { runSafetyBenchmark } from "../src/lib/safetyEvaluation";
const result = runSafetyBenchmark();
console.log(JSON.stringify({ ...result, generatedAt: new Date().toISOString(), scope: "Deterministic synthetic regression only; not model evaluation or clinical validation." }, null, 2));
if (result.checks.some(check => !check.passed)) process.exitCode = 1;