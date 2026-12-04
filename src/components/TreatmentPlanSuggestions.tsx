import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Copy, FileDown } from 'lucide-react';
import { GuidelineBasis } from '@/components/guidelines/GuidelineBasis';
import { AISafetyBanners, FailSafeNotice } from '@/components/governance/AISafetyNotices';
import { containsMedicationDosage } from '@/lib/clinical-rules-engine';
import { NOTE_SECTIONS, NOTE_LABELS, MBS_DOCUMENTATION_NOTICE, MBS_SOURCE_URL, NO_GUIDELINE_MATCH, type GuidelineDraft, type GuidelineCitation } from '@/lib/guidelines';
import { exportTreatmentPlanToPDF } from '@/lib/treatmentPlanPdfExport';
import { REVIEW_NOTICE } from '@/lib/researchPositioning';

interface Props { screeningData: any[]; mseFindings: any; patientContext: any }
type Draft = GuidelineDraft & { guideline_sources: GuidelineCitation[] };
export const TreatmentPlanSuggestions = ({screeningData,mseFindings,patientContext}:Props) => {
  const [draft,setDraft] = useState<Draft|null>(null);
  const [topic,setTopic] = useState('');
  const [busy,setBusy] = useState(false);
  const [failSafe,setFailSafe] = useState(false);
  const [safety,setSafety] = useState<any>(null);
  const {toast} = useToast();
  const generate = async () => {
    setBusy(true);setFailSafe(false);setDraft(null);
    try {
      const primary=screeningData[0];
      const {data,error}=await supabase.functions.invoke('generate-treatment-plan',{body:{screeningData,mseFindings,patientContext,guidelineTopic:topic,calculatedScores:Object.fromEntries(screeningData.map(s=>[s.tool_type,{total:s.total_score,severity:s.severity_level,rulesVersionId:s.rules_version_id}])),diagnosticCategory:primary?.tool_type,severity:primary?.severity_level}});
      if(error || data?.error || data?.failSafe) throw new Error(data?.error ?? error?.message ?? 'Draft unavailable');
      if(!data?.treatmentPlan?.documentation_notes || containsMedicationDosage(data.treatmentPlan)) throw new Error('Draft withheld for safety review.');
      setDraft(data.treatmentPlan);setSafety(data.safety);
      toast({title:'Draft notes ready for clinician editing'});
    } catch(error) {setFailSafe(true);toast({title:'Draft unavailable',description:error instanceof Error?error.message:'Please try again.',variant:'destructive'});}
    finally {setBusy(false);}
  };
  const copy = async () => {
    if(!draft) return;
    const text=[REVIEW_NOTICE,...NOTE_SECTIONS.map(s=>`${NOTE_LABELS[s]}\n${draft.documentation_notes[s]}`),'Guideline basis',...(draft.guideline_sources.length?draft.guideline_sources.map(c=>`${c.name} v${c.version} (${c.publication_date ?? c.publication_year}) — ${c.section_reference}\n${c.url}\nReference ${c.recommendation_id}`):[NO_GUIDELINE_MATCH]),MBS_DOCUMENTATION_NOTICE].join('\n\n');
    try {await navigator.clipboard.writeText(text);toast({title:'Draft copied for clinician editing'});} catch {toast({title:'Copy unavailable',variant:'destructive'});}
  };
  return <section className="space-y-5">
    <header><h2 className="font-semibold text-lg">Draft care-plan notes for clinician editing</h2><p className="text-sm text-muted-foreground">{REVIEW_NOTICE}</p></header>
    <div className="space-y-2"><Label htmlFor="guideline-topic">Guideline topic (clinician selected)</Label><Input id="guideline-topic" value={topic} onChange={e=>setTopic(e.target.value)} placeholder="e.g. depression or PTSD" maxLength={100}/></div>
    <Button onClick={()=>void generate()} disabled={busy || (!screeningData.length&&!mseFindings)}><Sparkles className="h-4 w-4 mr-2"/>{busy?'Drafting notes…':'Draft care-plan notes'}</Button>
    {failSafe && <FailSafeNotice/>}
    {draft && <>
      <AISafetyBanners safety={safety}/>
      <Alert><AlertDescription>Unsigned draft. No diagnosis or treatment decision is generated. Unknown details remain for the clinician to complete; this draft is not added to the client record.</AlertDescription></Alert>
      <div className="grid gap-4">{NOTE_SECTIONS.map(section=><div key={section} className="space-y-1"><Label htmlFor={`note-${section}`}>{NOTE_LABELS[section]}</Label><Textarea id={`note-${section}`} value={draft.documentation_notes[section]} onChange={e=>setDraft({...draft,documentation_notes:{...draft.documentation_notes,[section]:e.target.value}})} rows={3}/></div>)}</div>
      <GuidelineBasis citations={draft.guideline_sources}/>
      <section className="border-t border-border pt-4 space-y-2"><h3 className="font-semibold">MHTP documentation reference</h3><p className="text-sm text-muted-foreground">{MBS_DOCUMENTATION_NOTICE}</p><a href={MBS_SOURCE_URL} target="_blank" rel="noreferrer" className="text-primary text-sm underline">MBS Online</a></section>
      <div className="flex flex-wrap gap-2"><Button variant="outline" onClick={()=>void copy()}><Copy className="h-4 w-4 mr-2"/>Copy draft</Button><Button variant="outline" onClick={()=>exportTreatmentPlanToPDF({treatmentPlan:draft,patientContext,generatedDate:new Date()})}><FileDown className="h-4 w-4 mr-2"/>Export unsigned draft</Button></div>
    </>}
  </section>;
};
