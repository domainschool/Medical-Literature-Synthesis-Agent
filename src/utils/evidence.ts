export const determineEvidenceLevel = (title: string, abstract: string): string => {
  const text = (title + ' ' + abstract).toLowerCase();
  if (text.includes('meta-analysis') || text.includes('systematic review')) return 'Meta-Analysis';
  if (text.includes('phase 3') || text.includes('phase iii')) return 'Phase 3 Trial';
  if (text.includes('phase 2') || text.includes('phase ii')) return 'Phase 2 Trial';
  if (text.includes('phase 1') || text.includes('phase i')) return 'Phase 1 Trial';
  if (text.includes('randomized controlled') || text.includes('rct')) return 'RCT';
  if (text.includes('cohort')) return 'Cohort Study';
  if (text.includes('case report') || text.includes('case series')) return 'Case Report';
  if (text.includes('in vitro') || text.includes('preclinical') || text.includes('mice') || text.includes('animal') || text.includes('murine')) return 'Preclinical';
  return 'Observational';
};
