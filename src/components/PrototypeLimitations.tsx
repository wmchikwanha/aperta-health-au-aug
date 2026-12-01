import { PROTOTYPE_LIMITATIONS } from '@/lib/researchPositioning';

export function PrototypeLimitations() {
  return <section className="space-y-2 text-sm text-muted-foreground">
    <h2 className="font-semibold text-foreground">What this prototype is not</h2>
    <ul className="list-disc pl-5 space-y-1">{PROTOTYPE_LIMITATIONS.map((line) => <li key={line}>{line}</li>)}</ul>
  </section>;
}