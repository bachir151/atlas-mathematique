// Order of the library filter. Mathematics first, then the computer-science track.
export const domains = ['Algèbre', 'Géométrie', 'Analyse', 'Informatique'] as const;
export type Domain = typeof domains[number];

export interface LessonEntry {
  id: string;
  title: string;
  domain: Domain;
  status: 'validated' | 'prototype' | 'planned';
  href?: string;
  number: string;
  visual: 'square' | 'orbit' | 'wave' | 'tape';
}

// Navigation metadata only. No scientific explanations or lesson text here.
export const lessons: readonly LessonEntry[] = [
  { id: 'groupes-rotations', title: 'Groupes & rotations du carré', domain: 'Algèbre', status: 'validated', href: '/cours/groupes-rotations/', number: '01', visual: 'square' },
  { id: 'mediatrices-reflexions', title: 'Médiatrices & réflexions du plan', domain: 'Géométrie', status: 'validated', href: '/cours/mediatrices-reflexions/', number: '02', visual: 'orbit' },
  { id: 'suites-geometriques-sommes-infinies', title: 'Suites géométriques & sommes infinies', domain: 'Analyse', status: 'validated', href: '/cours/suites-geometriques-sommes-infinies/', number: '03', visual: 'wave' },
  { id: 'sous-groupes-entiers', title: 'Sous-groupes & multiples entiers', domain: 'Algèbre', status: 'validated', href: '/cours/sous-groupes-entiers/', number: '04', visual: 'square' },
  { id: 'groupes-cycliques', title: 'Groupes cycliques & ordre d’un élément', domain: 'Algèbre', status: 'validated', href: '/cours/groupes-cycliques/', number: '05', visual: 'orbit' },
  { id: 'morphismes-isomorphismes', title: 'Morphismes & isomorphismes de groupes', domain: 'Algèbre', status: 'validated', href: '/cours/morphismes-isomorphismes/', number: '06', visual: 'square' },
  { id: 'groupes-quotients', title: 'Groupes quotients & classes', domain: 'Algèbre', status: 'validated', href: '/cours/groupes-quotients/', number: '07', visual: 'wave' },
  { id: 'permutations-cycles', title: 'Permutations & cycles', domain: 'Algèbre', status: 'validated', href: '/cours/permutations-cycles/', number: '08', visual: 'orbit' },
  { id: 'actions-orbites-stabilisateurs', title: 'Actions de groupes, orbites & stabilisateurs', domain: 'Algèbre', status: 'validated', href: '/cours/actions-orbites-stabilisateurs/', number: '09', visual: 'square' },
  { id: 'lagrange-conjugaison', title: 'Lagrange & conjugaison', domain: 'Algèbre', status: 'validated', href: '/cours/lagrange-conjugaison/', number: '10', visual: 'wave' },
  { id: 'anneaux-corps', title: 'Anneaux & corps : deux opérations à la fois', domain: 'Algèbre', status: 'validated', href: '/cours/anneaux-corps/', number: '11', visual: 'orbit' },
  { id: 'ideaux-multiples', title: 'Idéaux & multiples', domain: 'Algèbre', status: 'validated', href: '/cours/ideaux-multiples/', number: '12', visual: 'square' },
  { id: 'anneaux-quotients-morphismes', title: 'Anneaux quotients & morphismes', domain: 'Algèbre', status: 'validated', href: '/cours/anneaux-quotients-morphismes/', number: '13', visual: 'wave' },
  { id: 'polynomes-division-racines', title: 'Polynômes, division & racines', domain: 'Algèbre', status: 'validated', href: '/cours/polynomes-division-racines/', number: '14', visual: 'orbit' },
  { id: 'irreductibilite-polynomes', title: 'Polynômes irréductibles & racines', domain: 'Algèbre', status: 'validated', href: '/cours/irreductibilite-polynomes/', number: '15', visual: 'square' },
  { id: 'corps-finis', title: 'Corps finis & polynômes irréductibles', domain: 'Algèbre', status: 'validated', href: '/cours/corps-finis/', number: '16', visual: 'wave' },
  // Computer-science track (numbered I1, I2…).
  { id: 'calculabilite-arret', title: 'Calculabilité & problème de l’arrêt', domain: 'Informatique', status: 'validated', href: '/cours/calculabilite-arret/', number: 'I1', visual: 'tape' },
  { id: 'theorie-information', title: 'Information, entropie & compression', domain: 'Informatique', status: 'validated', href: '/cours/theorie-information/', number: 'I2', visual: 'tape' },
  { id: 'optimisation-descente-gradient', title: 'Optimisation & descente de gradient', domain: 'Informatique', status: 'validated', href: '/cours/optimisation-descente-gradient/', number: 'I3', visual: 'tape' },
];

export function filterLessons(query: string, domain: string): readonly LessonEntry[] {
  const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr');
  const needle = normalize(query.trim());
  return lessons.filter(lesson => (domain === 'all' || lesson.domain === domain) && normalize(lesson.title).includes(needle));
}
