import { PROTOTYPE_LIMITATIONS, REGULATORY_NOTICE, RESEARCH_USE_NOTICE, EMERGENCY_NOTICE, TGA_GUIDANCE_URL } from '@/lib/researchPositioning';

export function PrototypeLimitations() {
  return <section className="space-y-2 text-sm text-muted-foreground">
    <h2 className="font-semibold text-foreground">What this prototype is not</h2>
    <ul className="list-disc pl-5 space-y-1">{PROTOTYPE_LIMITATIONS.map((line) => <li key={line}>{line}</li>)}</ul>
    <p>{RESEARCH_USE_NOTICE}</p>
    <p>{EMERGENCY_NOTICE}</p>
    <p>{REGULATORY_NOTICE}</p>
    <a className="inline-block underline text-primary" href={TGA_GUIDANCE_URL} target="_blank" rel="noopener noreferrer">TGA medical-software guidance</a>
  </section>;
}