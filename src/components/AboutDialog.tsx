import { PROTOTYPE_DESCRIPTION, IDIOM_NOTICE, REVIEW_NOTICE } from '@/lib/researchPositioning';
import { PrototypeLimitations } from '@/components/PrototypeLimitations';
import { Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const AboutDialog = () => {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-9 w-9">
          <Info className="h-5 w-5 stroke-[2.5]" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            About Aperta Health
            <Badge variant="secondary" className="text-xs">v1.0</Badge>
          </DialogTitle>
          <DialogDescription className="text-left space-y-4 pt-4">
            <p className="text-foreground font-medium">
              {PROTOTYPE_DESCRIPTION}
            </p>

            <div className="space-y-4 text-sm">
              <div>
                <p className="font-semibold text-foreground mb-1">What it does</p>
                <p>
                  {PROTOTYPE_DESCRIPTION}
                </p>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-2">Key features</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Assessment</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>Voice-to-text narrative capture</li>
                      <li>Bicultural Interpreter Mode</li>
                      <li>AI-assisted MSE generation</li>
                      <li>Risk-flag prompts (rules-based, for clinician follow-up)</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Screening battery</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>RHS-15 (refugee health)</li>
                      <li>PHQ-9 / PHQ-9 Refugee Modified</li>
                      <li>GAD-7, PCL-5, MMSE, GDS-15</li>
                      <li>HTQ Part IV (torture history)</li>
                      <li>WHODAS 2.0 (function)</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Diagnosis &amp; care plan</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>ICD-10 / ICD-11 / DSM-5-TR codes</li>
                      <li>Cultural formulation prompts</li>
                      <li>Suggested MBS items (2710 etc.)</li>
                      <li>Australian APS Guidelines / MBS Better Access aligned</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Crisis &amp; referral</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>Lifeline, 13YARN, 1800RESPECT, 000</li>
                      <li>State trauma services (STARTTS, Foundation House, QPASTT…)</li>
                      <li>Bicultural Worker → GP/Psychiatrist handover</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Roles</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>Bicultural Worker / Refugee Health Nurse / GP / Psychiatrist</li>
                      <li>Graduated access &amp; gating</li>
                      <li>FHIR AuditEvent trail</li>
                    </ul>
                  </div>
                  <div className="space-y-1.5">
                    <p className="font-medium text-foreground text-xs uppercase tracking-wide">Languages</p>
                    <ul className="list-disc list-inside space-y-0.5 ml-1 text-muted-foreground">
                      <li>Dari, Pashto, Urdu, Arabic</li>
                      <li>Swahili, Kirundi, Kinyarwanda</li>
                      <li>Mandarin, Vietnamese, Burmese</li>
                      <li>Dinka, Nuer (interpreter mode)</li>
                      <li>{IDIOM_NOTICE}</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-1">Clinical governance</p>
                <p className="text-muted-foreground">
                  {REVIEW_NOTICE}
                  Clinicians retain editorial control with full audit trails. FHIR R4 data
                  architecture supports interoperability. Demonstration data are synthetic. No medication dosages
                  are prescribed.
                </p>
              </div>

              <div>
                <p className="font-semibold text-foreground mb-1">Standards referenced</p>
                <div className="flex flex-wrap gap-1.5 mt-1">
                  {["FHIR R4 (AU Base)", "ICD-10", "ICD-11", "DSM-5-TR", "MBS Better Access", "LOINC"].map(tag => (
                    <Badge key={tag} variant="outline" className="text-xs font-normal">{tag}</Badge>
                  ))}
                </div>
              </div>

              <PrototypeLimitations />
              <div className="pt-2 border-t">
                <p className="text-xs text-muted-foreground italic">
                  <strong>Important:</strong> Aperta Health is a research prototype. It has not been clinically evaluated, is not included in the ARTG, and is not supplied for clinical use; its regulatory status has not been formally assessed.
                  Outputs assist documentation and clinical reasoning but do not replace professional
                  judgement. All AI-generated content requires registered-practitioner review before
                  clinical action.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  © {new Date().getFullYear()} Aperta Health · Opening the space between clinical
                  precision and cultural understanding.
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Contact the developer: <a href="mailto:wmchikwanha@gmail.com" className="underline hover:text-foreground">Walter Chikwanha — wmchikwanha@gmail.com</a>
                </p>
              </div>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};
