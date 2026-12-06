export interface SimulationResource {name: string; number: string; source: string; verifiedAt: string | null;}
const national = 'https://www.mentalhealthcommission.gov.au/find-support';
const contacts = 'https://www.mentalhealthcommission.gov.au/contacts';
// Verification is source lookup, not a test call or availability certification.
export const SIMULATION_RESOURCES: SimulationResource[] = [
  {name: 'Lifeline', number: '13 11 14', source: 'https://www.lifeline.org.au/get-help/services/crisis-support', verifiedAt: '2026-12-06T00:00:00Z'},
  {name: '13YARN', number: '13 92 76', source: contacts, verifiedAt: '2026-12-06T00:00:00Z'},
  {name: '1800RESPECT', number: '1800 737 732', source: contacts, verifiedAt: '2026-12-06T00:00:00Z'},
  {name: 'Suicide Call Back Service', number: '1300 659 467', source: national, verifiedAt: '2026-12-06T00:00:00Z'},
  {name: 'Kids Helpline', number: '1800 551 800', source: national, verifiedAt: '2026-12-06T00:00:00Z'},
  {name: 'Emergency', number: '000', source: 'https://www.lifeline.org.au/get-help/services/crisis-support', verifiedAt: '2026-12-06T00:00:00Z'},
  {name: 'TIS National', number: '131 450', source: 'https://www.tisnational.gov.au/en/Our-services/Language-services/Phone-interpreting', verifiedAt: '2026-12-06T00:00:00Z'},
  {name: 'STARTTS NSW', number: 'Not verified', source: 'https://www.startts.org.au', verifiedAt: null},
  {name: 'Foundation House VIC', number: 'Not verified', source: 'https://foundationhouse.org.au', verifiedAt: null},
];