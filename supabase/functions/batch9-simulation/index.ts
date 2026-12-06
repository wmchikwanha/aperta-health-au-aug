import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';
import { scenarioByKey, initialState, transitionSimulation, SIMULATED_ROLES, SIMULATION_VERSION, type SimulationAction, type SimulationState, type SimulatedRole } from '../_shared/simulation-rules.ts';

const headers = {'Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'authorization, x-client-info, apikey, content-type','Content-Type':'application/json'};
const reply = (body: unknown, status=200) => new Response(JSON.stringify(body),{status,headers});
const actions = ['advance_15','advance_day','acknowledge','record_referral','record_safeguarding','record_guardian','record_capacity','record_confidentiality','record_interpreter','record_followup','approve_extension','close'];
Deno.serve(async req => {
  if(req.method==='OPTIONS') return new Response(null,{headers});
  if(req.method!=='POST') return reply({error:'Method not allowed'},405);
  const url=Deno.env.get('SUPABASE_URL'), anon=Deno.env.get('SUPABASE_ANON_KEY'), service=Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if(!url||!anon||!service) return reply({error:'Simulation service unavailable'},503);
  const token=(req.headers.get('Authorization')??'').replace(/^Bearer\s+/i,'');
  const auth=createClient(url,anon);
  const {data:identity,error:authError}=await auth.auth.getUser(token);
  if(authError||!identity.user) return reply({error:'Sign in required'},401);
  const actor=identity.user.id;
  const db=createClient(url,service);
  const {data:allowed,error:roleError}=await db.rpc('has_role',{_user_id:actor,_role:'admin'});
  if(roleError||allowed!==true) return reply({error:'Administrator simulation access required'},403);
  try {
    const raw=await req.text();
    if(raw.length>2048) return reply({error:'Only fixed scenario commands are accepted'},400);
    const body=JSON.parse(raw);
    if(!body||typeof body!=='object'||Array.isArray(body)||Object.keys(body).some(k=>!['action','scenarioKey','runId','revision','simulatedRole','override'].includes(k))) return reply({error:'Only fixed scenario commands are accepted; no patient data or free text'},400);
    const action=body.action;
    const role=body.simulatedRole;
    if(!SIMULATED_ROLES.includes(role)) return reply({error:'Choose a simulated role'},400);
    if(!['none','routine','crisis'].includes(body.override??'none')) return reply({error:'Invalid simulated override'},400);
    let state:SimulationState;
    let events:unknown[];
    let key:string;
    let id:string|null=null;
    let revision:number|null=null;
    if(action==='start') {
      if(typeof body.scenarioKey!=='string'||body.runId!==undefined||body.revision!==undefined) return reply({error:'Invalid synthetic scenario start'},400);
      const scenario=scenarioByKey(body.scenarioKey);
      key=scenario.key; state=initialState(scenario);
      events=[{action:'start',minute:0,simulatedRole:role,detail:'Fixed invented scenario started; no patient or external action.'}];
    } else {
      if(!actions.includes(action)||typeof body.runId!=='string'||!/^[0-9a-f-]{36}$/i.test(body.runId)||!Number.isInteger(body.revision)||body.revision<0||body.scenarioKey!==undefined) return reply({error:'Invalid simulation command'},400);
      const {data:run,error}=await db.from('simulation_runs').select('id,owner_id,scenario_key,state,revision,rules_version').eq('id',body.runId).eq('owner_id',actor).maybeSingle();
      if(error) return reply({error:'Simulation could not be loaded'},503);
      if(!run) return reply({error:'Simulation not found or not owned by caller'},404);
      if(run.revision!==body.revision) return reply({error:'Simulation changed; reload before continuing'},409);
      if(run.rules_version!==SIMULATION_VERSION) return reply({error:'Archived simulation version; start a new run'},409);
      const result=transitionSimulation(scenarioByKey(run.scenario_key),run.state as SimulationState,action as SimulationAction,role as SimulatedRole,body.override??'none');
      state=result.state; events=result.events; key=run.scenario_key;id=run.id;revision=run.revision;
    }
    const {data:runId,error:commitError}=await db.rpc('commit_research_simulation',{_actor:actor,_scenario:key,_state:state,_events:events,_action:action,_run:id,_revision:revision});
    if(commitError) return reply({error:'Simulation could not be saved; reload before retrying'},409);
    return reply({runId,state,revision:revision===null?0:revision+1,simulation:true,externalActions:0});
  } catch(e) {
    // Errors are deterministic rehearsal validation messages, never patient text or service credentials.
    return reply({error:e instanceof SyntaxError?'Invalid simulation command':e instanceof Error?e.message:'Simulation command rejected'},400);
  }
});