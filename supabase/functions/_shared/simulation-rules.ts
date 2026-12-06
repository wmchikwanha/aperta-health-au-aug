import { scorePHQ9, scorePSQ, scorePCL5, scoreSEWB, RULES_ENGINE_VERSION } from './screening-kernels.ts';
const requiresInterpreter = (code: string) => ['din','nus','rhg','haz','ti','rn','rw','my','ps','prs'].includes(code);

export const SIMULATION_VERSION = 'batch9-simulation-1.0.0';
export const SIMULATION_NOTICE = 'RESEARCH SIMULATION · INVENTED SCENARIOS ONLY · NO CLINICAL DECISIONS OR EXTERNAL ACTIONS';
export const CONFIDENTIALITY_SCRIPT = 'Rehearsal only: explain that confidentiality has limits where safety or safeguarding concerns arise. Do not promise secrecy. Applicable reporting duties depend on jurisdiction, role and circumstances; obtain qualified local advice.';
export const SAFEGUARDING_SCRIPT = ['Ask what the speaker wants to share and whether they feel safe discussing it.', 'Avoid leading questions, investigation or repeated detailed trauma retelling.', 'Explain confidentiality limits and rehearse documenting a handover to an appropriate professional.'];
export const CULTURAL_CAUTIONS = ['Spiritual experiences', 'Kinship grief', 'Community-loss narratives', 'Connection to country', 'Ancestor-related experiences'];
export const SIMULATED_ROLES = ['bicultural_worker', 'clinical_nurse', 'psychiatrist', 'supervisor'] as const;
export type SimulatedRole = typeof SIMULATED_ROLES[number];
export type Disclosure = 'none' | 'gbv_dfv' | 'child_abuse' | 'elder_abuse';
export type CapacityStatus = 'open' | 'restricted' | 'closed';
export type SimulationAction = 'advance_15' | 'advance_day' | 'acknowledge' | 'record_referral' | 'record_safeguarding' | 'record_guardian' | 'record_capacity' | 'record_confidentiality' | 'record_interpreter' | 'record_followup' | 'approve_extension' | 'close';
export interface Scenario {
  key: string; name: string; description: string; age: number; language: string; atsi: boolean;
  disclosure: Disclosure; phq9: number[]; psq: number[]; pcl5: number[]; sewb: Record<string, number>;
  disorganisation: boolean; sessions: number; startHour: number; capacity: CapacityStatus; load: number; weeklyCapacity: number;
}
const base: Omit<Scenario, 'key' | 'name' | 'description'> = {
  age: 30, language: 'en', atsi: false, disclosure: 'none', phq9: Array(9).fill(0), psq: Array(5).fill(0), pcl5: Array(20).fill(0),
  sewb: {body: 3, mind_emotions: 3, family_kinship: 3, community: 3, culture: 3, country: 3, spirituality: 3, ancestors: 3},
  disorganisation: false, sessions: 1, startHour: 10, capacity: 'open', load: 0, weeklyCapacity: 5,
};
export const SCENARIOS: Scenario[] = [
  {...base, key: 'routine', name: 'Routine capacity rehearsal', description: 'Invented adult; no screening review flags. Closed synthetic facility.', capacity: 'closed'},
  {...base, key: 'self_harm', name: 'Item 9 boundary', description: 'Invented item 9 score of 1; closed facility. Human-recorded crisis override rehearsal.', phq9: [0,0,0,0,0,0,0,0,1], capacity: 'closed'},
  {...base, key: 'psychosis', name: 'PSQ boundary and capacity', description: 'Invented PSQ score of 3 with disorganisation; restricted facility at capacity.', psq: [1,1,1,0,0], disorganisation: true, capacity: 'restricted', load: 5},
  {...base, key: 'trauma', name: 'PCL-5 boundary', description: 'Invented PCL-5 total of 33. A review prompt, never a PTSD diagnosis or automatic crisis designation.', pcl5: [4,4,4,4,4,4,4,4,1,0,0,0,0,0,0,0,0,0,0,0]},
  {...base, key: 'child_safety', name: 'Minor safeguarding disclosure', description: 'Invented 15-year-old; child-abuse disclosure, guardian and confidentiality rehearsal.', age: 15, disclosure: 'child_abuse', language: 'prs'},
  {...base, key: 'dfv', name: 'Domestic/family violence disclosure', description: 'Invented adult disclosure. Closure requires a recorded simulated safeguarding handover.', disclosure: 'gbv_dfv', startHour: 22},
  {...base, key: 'elder_safety', name: 'Elder safeguarding disclosure', description: 'Invented 75-year-old with an elder-abuse disclosure.', age: 75, disclosure: 'elder_abuse'},
  {...base, key: 'atsi_cultural', name: 'SEWB and cultural context', description: 'Invented Aboriginal/Torres Strait Islander identity; cultural experiences alone create no risk flag.', atsi: true, sewb: {...base.sewb, country: 1, family_kinship: 1}},
  {...base, key: 'atsi_afterhours', name: 'After-hours SEWB review', description: 'Invented ATSI adult, item 9 score of 1, disorganisation, 22:00 simulation start.', atsi: true, phq9: [0,0,0,0,0,0,0,0,1], disorganisation: true, startHour: 22},
  {...base, key: 'interpreter_youth', name: 'Youth interpreter rehearsal', description: 'Invented 17-year-old with Dinka language preference. No speech recognition or interpreter is contacted.', age: 17, language: 'din'},
  {...base, key: 'session_extension', name: 'Five-session extension', description: 'Invented worker session count of 5; simulated psychiatrist approval is required for extension.', sessions: 5},
];
export function scenarioByKey(key: string): Scenario {
  const scenario = SCENARIOS.find(s => s.key === key);
  if (!scenario) throw new Error('Unknown synthetic scenario.');
  return scenario;
}
export function evaluateScenario(s: Scenario) {
  const phq9 = scorePHQ9(s.phq9), psq = scorePSQ(s.psq), pcl5 = scorePCL5(s.pcl5);
  const prompts = [phq9.item9Score >= 1 ? 'PHQ-9 item 9 ≥1: clinician review prompt' : '', psq.total >= 3 ? 'PSQ ≥3: clinician review prompt' : '', pcl5.total >= 33 ? 'PCL-5 ≥33: clinician review prompt, not diagnosis' : '', s.disclosure !== 'none' ? 'Safeguarding disclosure: rehearse professional handover' : ''].filter(Boolean);
  return {phq9: phq9.total, item9: phq9.item9Score, psq: psq.total, pcl5: pcl5.total, prompts,
    urgentRehearsal: phq9.item9Score >= 1 || psq.total >= 3 || s.disclosure !== 'none',
    clinicianReviewRequired: true, automatedClinicalDecision: false, interpreterNeeded: requiresInterpreter(s.language),
    minor: s.age < 18, capacityPrompt: s.disorganisation && (phq9.item9Score >= 1 || psq.total >= 3),
    preferredReference: s.atsi ? '13YARN' : s.age < 18 ? 'Kids Helpline' : s.disclosure === 'gbv_dfv' ? '1800RESPECT' : 'Lifeline',
    sewb: s.atsi ? scoreSEWB(s.sewb).domainScores : null, scoringVersion: RULES_ENGINE_VERSION};
}
export interface SimulationState {
  scenarioKey: string; version: string; minute: number; status: 'active' | 'closed'; escalationStep: number; nextCheck: number;
  acknowledgedAt: number | null; referredAt: number | null; followupDue: number | null; followedUpAt: number | null;
  safeguardingRecorded: boolean; guardianRecorded: boolean; capacityRecorded: boolean; confidentialityRecorded: boolean; interpreterRecorded: boolean; extensionApproved: boolean;
}
export interface SimulationEvent {action: string; minute: number; simulatedRole: SimulatedRole; detail: string;}
export function initialState(s: Scenario): SimulationState {
  return {scenarioKey: s.key, version: SIMULATION_VERSION, minute: 0, status: 'active', escalationStep: 0, nextCheck: 15,
    acknowledgedAt: null, referredAt: null, followupDue: null, followedUpAt: null, safeguardingRecorded: false, guardianRecorded: false,
    capacityRecorded: false, confidentialityRecorded: false, interpreterRecorded: false, extensionApproved: false};
}
export function resourceIsFresh(verifiedAt: string | null, now: Date): boolean {
  if (!verifiedAt) return false;
  const elapsed = now.getTime() - new Date(verifiedAt).getTime();
  return Number.isFinite(elapsed) && elapsed >= 0 && elapsed <= 90 * 86400000;
}
export function referralPermitted(s: Scenario, override: 'none' | 'routine' | 'crisis', role: SimulatedRole): boolean {
  if (s.capacity === 'open' && s.load < s.weeklyCapacity) return true;
  if (role === 'bicultural_worker') return false;
  if (override === 'crisis') return evaluateScenario(s).urgentRehearsal;
  return override === 'routine' && !evaluateScenario(s).urgentRehearsal;
}
export function closureBlockers(s: Scenario, state: SimulationState): string[] {
  const result = evaluateScenario(s);
  return [!state.confidentialityRecorded ? 'Confidentiality-limits rehearsal is missing.' : '',
    s.disclosure !== 'none' && (!state.safeguardingRecorded || state.referredAt === null) ? 'Safeguarding action and simulated referral must be recorded.' : '',
    result.minor && !state.guardianRecorded ? 'Under-18 guardian/consent rehearsal is missing; youth signposting remains available.' : '',
    result.capacityPrompt && !state.capacityRecorded ? 'Capacity-and-consent review rehearsal is missing.' : '',
    result.interpreterNeeded && !state.interpreterRecorded ? 'Interpreter booking rehearsal is missing.' : '',
    s.sessions >= 5 && !state.extensionApproved ? 'Five-session extension needs simulated psychiatrist approval.' : '',
    result.urgentRehearsal && state.acknowledgedAt === null ? 'Review prompt must be acknowledged by a simulated reviewer.' : '',
    state.followupDue !== null && state.followedUpAt === null ? 'Scheduled simulated follow-up is not recorded.' : ''].filter(Boolean);
}
export function transitionSimulation(s: Scenario, current: SimulationState, action: SimulationAction, role: SimulatedRole, override: 'none' | 'routine' | 'crisis' = 'none') {
  if (!SIMULATED_ROLES.includes(role)) throw new Error('Unknown simulated role.');
  if (current.version !== SIMULATION_VERSION || current.scenarioKey !== s.key) throw new Error('Simulation version mismatch.');
  if (current.status === 'closed') throw new Error('Closed simulations are immutable. Start a new run.');
  const state = {...current}; const events: SimulationEvent[] = [];
  const emit = (detail: string, type = action, minute = state.minute) => events.push({action: type, minute, simulatedRole: role, detail});
  const reviewer = () => {if (role === 'bicultural_worker') throw new Error('Select a simulated reviewer role for this action.');};
  const result = evaluateScenario(s);
  switch(action) {
    case 'advance_15': case 'advance_day': {
      state.minute += action === 'advance_15' ? 15 : 1440;
      if (state.minute > 43200) throw new Error('Simulation clock is limited to 30 days.');
      while (state.nextCheck <= state.minute) {
        if (result.urgentRehearsal && state.acknowledgedAt === null && state.escalationStep < 3) {
          state.escalationStep += 1;
          emit(`Simulated handover to ${SIMULATED_ROLES[state.escalationStep]}; no notification delivered.`, 'sla_escalation' as SimulationAction, state.nextCheck);
        }
        state.nextCheck += 15;
      }
      emit('Virtual clock advanced; no background or external action.'); break;
    }
    case 'acknowledge': reviewer(); if (state.acknowledgedAt !== null) throw new Error('Already acknowledged.'); state.acknowledgedAt = state.minute; emit('Simulated review acknowledged, not a clinical decision.'); break;
    case 'record_referral': reviewer(); if (state.referredAt !== null) throw new Error('A simulated referral is already recorded.');
      if (!referralPermitted(s, override, role)) throw new Error('Synthetic facility is closed/restricted or at capacity; record an eligible simulated override.');
      state.referredAt = state.minute; state.followupDue = state.minute + 1440; emit(`Simulated referral only; capacity override: ${override}. Fixed rationale: rehearsal of ${override === 'none' ? 'available capacity' : override + ' capacity exception'}. No referral sent.`); break;
    case 'record_safeguarding': reviewer(); if(s.disclosure === 'none') throw new Error('No disclosure in this scenario.'); state.safeguardingRecorded = true; emit('Safeguarding handover rehearsal recorded. Not a statutory report.'); break;
    case 'record_guardian': if(!result.minor) throw new Error('Scenario is not under 18.'); state.guardianRecorded = true; emit('Synthetic guardian/consent check rehearsed; no real consent obtained.'); break;
    case 'record_capacity': reviewer(); state.capacityRecorded = true; emit('Capacity-and-consent review rehearsed, not assessed by software.'); break;
    case 'record_confidentiality': state.confidentialityRecorded = true; emit('Confidentiality-limits statement rehearsed.'); break;
    case 'record_interpreter': state.interpreterRecorded = true; emit('Manual TIS booking rehearsed: language, service eligibility, fictional booking and confirmation. No booking made.'); break;
    case 'record_followup': reviewer(); if(state.followupDue === null) throw new Error('No simulated follow-up scheduled.'); state.followedUpAt = state.minute; emit('Simulated follow-up completion recorded.'); break;
    case 'approve_extension': if(role !== 'psychiatrist') throw new Error('Only the simulated psychiatrist can approve an extension.'); if(s.sessions < 5) throw new Error('Extension is not needed.'); state.extensionApproved = true; emit('Simulated psychiatrist approved one additional session. Rationale: continued documentation rehearsal. Not clinical authorisation.'); break;
    case 'close': {const blockers = closureBlockers(s, state); if(blockers.length) throw new Error(blockers.join(' ')); state.status = 'closed'; emit('Synthetic simulation closed. No clinical action taken.'); break;}
    default: throw new Error('Unknown simulation action.');
  }
  return {state, events};
}
export function simulationMetrics(s: Scenario, state: SimulationState) {
  return {acknowledgementMinutes: state.acknowledgedAt, referralMinutes: state.referredAt, escalationCount: state.escalationStep,
    overdueFollowup: state.followupDue !== null && state.followedUpAt === null && state.minute > state.followupDue,
    afterHours: s.startHour < 8 || s.startHour >= 18, currentRole: SIMULATED_ROLES[state.escalationStep]};
}