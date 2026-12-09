/* Niveaux et matières proposés sur la page d'accueil.
   Chaque chapitre indique son niveau (niv) et sa matière (mat) avec les identifiants ci-dessous. */
window.CATALOGUE = [
  { id: '1re', nom: '1re STMG', matieres: [
    { id: 'management', nom: 'Management', c: '#e8467f', ico: 'M' },
    { id: 'sdgn', nom: 'Sciences de gestion et numérique', c: '#1fae6a', ico: 'SG' },
    { id: 'eco-droit', nom: 'Économie-droit', c: '#3b82f6', ico: 'ÉD' }
  ]},
  { id: 'term', nom: 'Terminale STMG', matieres: [
    { id: 'msgn', nom: 'Management, sciences de gestion et numérique', c: '#1fae6a', ico: 'MS' },
    { id: 'gestion-finance', nom: 'Gestion et finance', c: '#f08a24', ico: 'GF' },
    { id: 'eco-droit', nom: 'Économie-droit', c: '#3b82f6', ico: 'ÉD' }
  ]},
  /* Niveaux annoncés : avenir: true affiche « à venir ! » ; retirer cette mention quand des matières sont ajoutées */
  { id: 'bts', nom: 'BTS', avenir: true, matieres: [] },
  { id: 'dcg', nom: 'DCG', avenir: true, matieres: [] },
  { id: 'dscg', nom: 'DSCG', avenir: true, matieres: [] }
];
