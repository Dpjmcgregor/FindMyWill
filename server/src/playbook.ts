export const standardChecks = [
  'Review client-provided solicitor, will writer, or conveyancer details',
  'Contact known law firms and will-writing providers using outreach templates',
  'Ask about bank safe custody or deposit box indicators',
  'Check clues in prior correspondence, insurance files, and employer records',
  'Assess likely home storage locations and digital providers'
];

export function getDecisionPath(input: { knownOrgs?: string; possibleStorage?: string }) {
  const tasks = [...standardChecks];
  if (!input.knownOrgs) tasks.push('Run regional law-firm shortlist outreach based on address area');
  if ((input.possibleStorage || '').toLowerCase().includes('online')) tasks.push('Prioritise online will provider checks');
  return tasks;
}
