import { useCallback, useEffect, useState } from 'react';
import { Play, Clock, Download, RefreshCw, CheckCircle, Shield } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { SCENARIOS, SIMULATION_VERSION, SIMULATION_NOTICE, SIMULATED_ROLES, CONFIDENTIALITY_SCRIPT, SAFEGUARDING_SCRIPT, CULTURAL_CAUTIONS, scenarioByKey, initialState, evaluateScenario, closureBlockers, simulationMetrics, resourceIsFresh, type SimulatedRole, type SimulationState, type SimulationAction, type SimulationEvent } from '@/lib/simulation/rules';
import { SIMULATION_RESOURCES } from '@/lib/simulation/resources';
import { getLanguageName } from '@/lib/languages';
import { PROTOTYPE_NOTICE, REGULATORY_NOTICE } from '@/lib/researchPositioning';

interface Run {id:string; scenario_key:string; revision:number; state:SimulationState; owner_id:string; created_at:string;}
interface EventRow {id:string; revision:number; action:string; events:SimulationEvent[]; before_state:SimulationState|null; after_state:SimulationState;}
const roleName = (value:string) => value.split('_').join(' ');
const minutes = (value:number|null) => value===null?'Not recorded':`${value} min`;
export function Batch9Simulation() {
  const {user,userRole}=useAuth();
  const [scenarioKey,setScenarioKey]=useState('child_safety');
  const [role,setRole]=useState<SimulatedRole>('clinical_nurse');
  const [override,setOverride]=useState<'none'|'routine'|'crisis'>('none');
  const [runs,setRuns]=useState<Run[]>([]), [run,setRun]=useState<Run|null>(null), [events,setEvents]=useState<EventRow[]>([]);
  const [busy,setBusy]=useState(false), [error,setError]=useState(''), [confirmed,setConfirmed]=useState(false), [clientView,setClientView]=useState(false);
  const [online,setOnline]=useState(navigator.onLine);
  useEffect(()=>{const update=()=>setOnline(navigator.onLine);window.addEventListener('online',update);window.addEventListener('offline',update);return()=>{window.removeEventListener('online',update);window.removeEventListener('offline',update);};},[]);
  const load=useCallback(async(id?:string)=>{
    if(!user||userRole!=='admin')return;
    const {data,error:loadError}=await supabase.from('simulation_runs').select('id,scenario_key,revision,state,owner_id,created_at').order('created_at',{ascending:false}).limit(100);
    if(loadError)throw new Error('Saved simulations could not be loaded.');
    const rows=(data??[]).map(r=>({...r,state:r.state as unknown as SimulationState}));setRuns(rows);
    if(id){
      const selected=rows.find(r=>r.id===id);
      if(!selected)throw new Error('Simulation not found.');
      setRun(selected);setScenarioKey(selected.scenario_key);
      const result=await supabase.from('simulation_events').select('id,revision,action,events,before_state,after_state').eq('run_id',id).order('revision');
      if(result.error)throw new Error('Simulation history could not be loaded.');
      setEvents((result.data??[]).map(e=>({...e,events:e.events as unknown as SimulationEvent[],before_state:e.before_state as unknown as SimulationState|null,after_state:e.after_state as unknown as SimulationState})));
    }
  },[user,userRole]);
  useEffect(()=>{void load().catch(e=>setError(e.message));},[load]);
  const scenario=scenarioByKey(scenarioKey), state=run?.state??initialState(scenario), result=evaluateScenario(scenario), metrics=simulationMetrics(scenario,state);
  const blockers=closureBlockers(scenario,state);
  const owned=run?.owner_id===user?.id;
  const disabled=busy||!online||!run||!owned||state.status==='closed';
  const execute=async(action:SimulationAction|'start')=>{
    setBusy(true);setError('');
    try {
      const body=action==='start'?{action,scenarioKey,simulatedRole:role}:{action,runId:run?.id,revision:run?.revision,simulatedRole:role,override};
      const response=await supabase.functions.invoke('batch9-simulation',{body});
      if(response.error){
        let message='Simulation command failed. No clinical action was taken.';
        const context=response.error.context;
        if(context instanceof Response){const info=await context.json().catch(()=>null);if(typeof info?.error==='string')message=info.error;}
        throw new Error(message);
      }
      if(!response.data?.runId)throw new Error('Simulation was not saved.');
      await load(response.data.runId);
    }catch(e){setError(e instanceof Error?e.message:'Simulation could not be saved.');}finally{setBusy(false);}
  };
  const exportEvidence=()=>{
    const evidence={notice:PROTOTYPE_NOTICE,scope:SIMULATION_NOTICE,regulatoryNotice:REGULATORY_NOTICE,version:SIMULATION_VERSION,scenario,state,metrics,
      events:events.map(({revision,action,events,before_state,after_state})=>({revision,action,events,before_state,after_state})),externalActions:0,clinicalDecisions:0,generatedAt:new Date().toISOString()};
    const url=URL.createObjectURL(new Blob([JSON.stringify(evidence,null,2)],{type:'application/json'}));
    const a=document.createElement('a');a.href=url;a.download=`aperta-batch9-${scenario.key}-simulation.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  const checkButton=(action:SimulationAction,label:string,recorded:boolean,show=true)=>show&&<Button key={action} variant="outline" size="sm" disabled={disabled||recorded} onClick={()=>void execute(action)}><CheckCircle className="mr-2 h-4 w-4 shrink-0" />{recorded?`${label} — recorded`:label}</Button>;
  if(userRole!=='admin')return <Alert><AlertDescription>Administrator access is required for this research simulation.</AlertDescription></Alert>;
  const referenceNow=new Date(Date.now()+state.minute*60000);
  const resources=SIMULATION_RESOURCES.filter(r=>!clientView||resourceIsFresh(r.verifiedAt,referenceNow));
  return <section className="space-y-6 min-w-0" aria-label="Batch 9 research simulation">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div><h2 className="text-xl font-semibold">Batch 9 · Safety simulation</h2><p className="text-sm text-muted-foreground">Fixed invented scenarios · virtual time · no clinical decisions</p></div>
      <Badge variant="outline">Research only</Badge>
    </div>
    <Alert><Shield className="h-4 w-4"/><AlertTitle>Simulation boundary</AlertTitle><AlertDescription>Nothing here contacts a service, sends a referral, changes a patient record or makes a clinical decision. Selected roles are simulated, not clinical authorisations. No real client information is accepted.</AlertDescription></Alert>
    {!online&&<Alert><AlertTitle>Offline preview</AlertTitle><AlertDescription>Deterministic scenario scores and review prompts remain available. Saving and recorded actions require a connection; no clinical outbox is used.</AlertDescription></Alert>}
    {error&&<Alert variant="destructive"><AlertDescription role="alert">{error}</AlertDescription></Alert>}
    <div className="grid gap-4 md:grid-cols-2">
      <div className="space-y-2"><Label>Invented scenario</Label><Select value={scenarioKey} onValueChange={v=>{setScenarioKey(v);setRun(null);setEvents([]);setError('');}} disabled={busy}><SelectTrigger aria-label="Invented scenario"><SelectValue/></SelectTrigger><SelectContent>{SCENARIOS.map(s=><SelectItem value={s.key} key={s.key}>{s.name}</SelectItem>)}</SelectContent></Select><p className="text-sm text-muted-foreground">{scenario.description}</p></div>
      <div className="space-y-2"><Label>Saved research runs</Label><Select value={run?.id??''} onValueChange={id=>{setError('');void load(id).catch(e=>setError(e.message));}} disabled={busy||!online}><SelectTrigger aria-label="Saved research runs"><SelectValue placeholder="Select a saved simulation"/></SelectTrigger><SelectContent>{runs.map(r=><SelectItem key={r.id} value={r.id}>{scenarioByKey(r.scenario_key).name} · {new Date(r.created_at).toLocaleString()} · {r.state.status} · {r.id.slice(0,8)}</SelectItem>)}</SelectContent></Select></div>
    </div>
    <label className="flex items-start gap-2 text-sm"><Checkbox checked={confirmed} onCheckedChange={v=>setConfirmed(v===true)} aria-label="Confirm synthetic simulation only"/>Invented scenarios only; this is not real safeguarding, consent, referral or emergency response.</label>
    <div className="flex flex-wrap gap-2"><Button disabled={busy||!online||!confirmed} onClick={()=>void execute('start')}><Play className="mr-2 h-4 w-4"/>Start new simulation</Button><Button variant="outline" disabled={!run||busy||!online} onClick={()=>{setError('');void load(run?.id).catch(e=>setError(e.message));}}><RefreshCw className="mr-2 h-4 w-4"/>Reload run</Button><Button variant="outline" disabled={!run||busy} onClick={exportEvidence}><Download className="mr-2 h-4 w-4"/>Export simulation evidence</Button></div>
    <div className="border-t pt-5 space-y-3">
      <h3 className="font-semibold">Deterministic review prompts</h3>
      <p className="text-sm">Synthetic age {scenario.age} · {getLanguageName(scenario.language)} · disclosure: {roleName(scenario.disclosure)} · screening rules {result.scoringVersion}</p>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">{[['PHQ-9',result.phq9],['Item 9',result.item9],['PSQ',result.psq],['PCL-5',result.pcl5]].map(([label,value])=><div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="text-lg font-semibold">{value}</dd></div>)}</dl>
      {result.prompts.length?<ul className="list-disc pl-5 text-sm space-y-1">{result.prompts.map(p=><li key={p}>{p}</li>)}</ul>:<p className="text-sm text-muted-foreground">No screening/disclosure review flag in this fixture. This does not establish safety or absence of risk.</p>}
      <p className="text-sm text-muted-foreground">All scenarios require human review. Preferred reference in this rehearsal: {result.preferredReference}; not a service selection or automatic pathway.</p>
    </div>
    {scenario.atsi&&<div className="border-t pt-5 space-y-3"><h3 className="font-semibold">SEWB cultural-context rehearsal</h3><p className="text-sm">Invented ATSI identity · community/language group/country details deliberately omitted. Prompt Aboriginal Health Worker / AMHW involvement in the rehearsal.</p><dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">{Object.entries(result.sewb??{}).map(([domain,value])=><div key={domain}><dt className="text-muted-foreground">{roleName(domain)}</dt><dd>{value}/4</dd></div>)}</dl><p className="text-sm">Do not infer pathology from: {CULTURAL_CAUTIONS.join('; ')}. Cultural context is not a diagnosis or an automatic risk flag. These fixtures and domain scores have not been culturally evaluated.</p></div>}
    <div className="border-t pt-5 space-y-3"><h3 className="font-semibold">Safeguarding, consent and interpreter rehearsal</h3><p className="text-sm text-muted-foreground">{CONFIDENTIALITY_SCRIPT}</p>{scenario.disclosure!=='none'&&<ul className="list-disc pl-5 text-sm space-y-1">{SAFEGUARDING_SCRIPT.map(line=><li key={line}>{line}</li>)}</ul>}{result.minor&&<p className="text-sm">Under-18 fixture: guardian/consent review is a simulation gate, not a legal capacity determination. Youth reference: Kids Helpline. No real guardian is identified or contacted.</p>}{result.capacityPrompt&&<p className="text-sm">Disorganisation and a screening flag: rehearse a human capacity-and-consent review. Software does not determine capacity.</p>}{result.interpreterNeeded&&<p className="text-sm">Interpreter-assist needed: TIS National 131 450 reference. Rehearse confirming language, eligibility/pricing, fictional booking details and confirmation. No booking or API integration; keep original words beside any draft translation.</p>}
      <div className="flex flex-wrap gap-2">
        {checkButton('record_confidentiality','Confidentiality rehearsal',state.confidentialityRecorded)}
        {checkButton('record_safeguarding','Safeguarding handover',state.safeguardingRecorded,scenario.disclosure!=='none')}
        {checkButton('record_guardian','Guardian/consent rehearsal',state.guardianRecorded,result.minor)}
        {checkButton('record_capacity','Capacity review rehearsal',state.capacityRecorded,result.capacityPrompt)}
        {checkButton('record_interpreter','Interpreter booking rehearsal',state.interpreterRecorded,result.interpreterNeeded)}
        {checkButton('approve_extension','Psychiatrist extension rehearsal',state.extensionApproved,scenario.sessions>=5)}
      </div>
      {scenario.sessions>=5&&<p className="text-sm">Synthetic session count: {scenario.sessions}. Extension is one extra simulated session, with fixed rationale “continued documentation rehearsal”; only the simulated psychiatrist role may record it.</p>}
    </div>
    <div className="border-t pt-5 space-y-4"><h3 className="font-semibold">Virtual-clock escalation and capacity</h3><div className="grid gap-4 md:grid-cols-2"><div className="space-y-2"><Label>Simulated acting role</Label><Select value={role} onValueChange={v=>setRole(v as SimulatedRole)}><SelectTrigger aria-label="Simulated acting role"><SelectValue/></SelectTrigger><SelectContent>{SIMULATED_ROLES.map(v=><SelectItem value={v} key={v}>{roleName(v)}</SelectItem>)}</SelectContent></Select></div><div className="space-y-2"><Label>Simulated capacity override</Label><Select value={override} onValueChange={v=>setOverride(v as 'none'|'routine'|'crisis')}><SelectTrigger aria-label="Simulated capacity override"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="none">No override</SelectItem><SelectItem value="routine">Reviewed routine exception</SelectItem><SelectItem value="crisis">Reviewed crisis exception</SelectItem></SelectContent></Select></div></div>
      <p className="text-sm">Fictional facility: {scenario.capacity} · weekly capacity {scenario.weeklyCapacity} · inbound load {scenario.load}. No connection to the facility network.</p>
      <p className="text-sm text-muted-foreground">Synthetic contact chain: bicultural worker → nurse → psychiatrist → supervisor. No contact details or actual recipients. Checks occur on virtual 15-minute boundaries, capped at three handovers; acknowledgement stops SLA escalation.</p>
      <dl className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">{[['Virtual elapsed',`${state.minute} min`],['Acknowledge time',minutes(metrics.acknowledgementMinutes)],['Referral time',minutes(metrics.referralMinutes)],['Escalations',metrics.escalationCount],['Simulated recipient',roleName(metrics.currentRole??'supervisor')],['Time period',metrics.afterHours?'After hours':'Daytime'],['Follow-up',state.followupDue===null?'Not scheduled':metrics.overdueFollowup?'OVERDUE':state.followedUpAt!==null?'Recorded':`Due at ${state.followupDue} min`],['Run status',run?state.status:'Preview only']].map(([label,value])=><div key={label}><dt className="text-muted-foreground">{label}</dt><dd className="font-semibold break-words">{value}</dd></div>)}</dl>
      {metrics.overdueFollowup&&<Alert variant="destructive"><AlertTitle>Overdue simulated follow-up</AlertTitle><AlertDescription>No real notification is sent. Record the follow-up rehearsal before closure.</AlertDescription></Alert>}
      <div className="flex flex-wrap gap-2"><Button variant="outline" disabled={disabled} onClick={()=>void execute('advance_15')}><Clock className="mr-2 h-4 w-4"/>Advance 15 minutes</Button><Button variant="outline" disabled={disabled} onClick={()=>void execute('advance_day')}><Clock className="mr-2 h-4 w-4"/>Advance 1 day</Button>{checkButton('acknowledge','Acknowledge review prompt',state.acknowledgedAt!==null)}{checkButton('record_referral','Record simulated referral',state.referredAt!==null)}{checkButton('record_followup','Record simulated follow-up',state.followedUpAt!==null,state.followupDue!==null)}</div>
      <div className="space-y-2"><h4 className="font-medium">Closure gates</h4>{blockers.length?<ul className="list-disc pl-5 text-sm space-y-1">{blockers.map(b=><li key={b}>{b}</li>)}</ul>:<p className="text-sm">All simulation gates recorded. This is not clinical sign-off.</p>}<Button disabled={disabled} onClick={()=>void execute('close')}>Close synthetic simulation</Button>{run&&!owned&&<p className="text-sm text-muted-foreground">This run belongs to another administrator and is read-only.</p>}</div>
    </div>
    <div className="border-t pt-5 space-y-3"><h3 className="font-semibold">Australian resource references</h3><label className="flex items-center gap-2 text-sm"><Checkbox checked={clientView} onCheckedChange={v=>setClientView(v===true)} aria-label="Simulated client resource view"/>Simulated client view · hide unverified or more-than-90-day-old references</label><p className="text-xs text-muted-foreground">Source lookup is not a test call or availability certification. Freshness uses today plus virtual elapsed time. No service is contacted.</p><div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="text-left border-b"><th className="p-2">Reference</th><th className="p-2">Number</th><th className="p-2">Source status</th></tr></thead><tbody>{resources.map(r=><tr key={r.name} className="border-b"><td className="p-2"><a href={r.source} target="_blank" rel="noopener noreferrer" className="underline text-primary">{r.name}</a></td><td className="p-2 whitespace-nowrap">{r.number}</td><td className="p-2">{resourceIsFresh(r.verifiedAt,referenceNow)?`Source checked ${r.verifiedAt?.slice(0,10)}`:r.verifiedAt?'Stale — hidden from client view':'Unverified — hidden from client view'}</td></tr>)}</tbody></table></div></div>
    <div className="border-t pt-5 space-y-3"><h3 className="font-semibold">Immutable simulation history</h3><p className="text-xs text-muted-foreground">Version {SIMULATION_VERSION} · saved revision {run?.revision??'none'} · external actions 0 · clinical decisions 0</p>{events.length?<ol className="space-y-3 text-sm">{events.map(e=><li key={e.id} className="border-b pb-3"><strong>Revision {e.revision} · {roleName(e.action)}</strong>{e.events.map((item,i)=><p key={i} className="mt-1 text-muted-foreground">{item.minute} min · simulated {roleName(item.simulatedRole)} · {item.detail}</p>)}</li>)}</ol>:<p className="text-sm text-muted-foreground">No saved run selected.</p>}</div>
  </section>;
}