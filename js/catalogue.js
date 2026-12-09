/* Niveaux et matières proposés sur la page d'accueil.
   Chaque chapitre indique son niveau (niv) et sa matière (mat) avec les identifiants ci-dessous.
   Code couleur par DOMAINE (et non par matière) :
     rose  #e8467f = management · vert #12a061 = sciences de gestion et spécialités
     bleu  #3b82f6 = économie-droit · jaune #c98a00 = méthodologie (onglet commun) */
window.DOMAINES = {
  management: { nom: 'Management', c: '#e8467f', hl: '#ff8fbf' },
  gestion: { nom: 'Sciences de gestion', c: '#12a061', hl: '#7ee0a8' },
  ecodroit: { nom: 'Économie-droit', c: '#3b82f6', hl: '#8fc2ff' }
};
window.CATALOGUE = [
  { id: '1re', nom: '1re STMG', matieres: [
    { id: 'management', nom: 'Management', dom: 'management', ico: 'M' },
    { id: 'sdgn', nom: 'Sciences de gestion et numérique', dom: 'gestion', ico: 'SG' },
    { id: 'eco-droit', nom: 'Économie-droit', dom: 'ecodroit', ico: 'ÉD' }
  ]},
  { id: 'term', nom: 'Terminale STMG', matieres: [
    { id: 'msgn', nom: 'Management, sciences de gestion et numérique', dom: 'management', ico: 'MS' },
    { id: 'eco-droit', nom: 'Économie-droit', dom: 'ecodroit', ico: 'ÉD' },
    { id: 'gestion-finance', nom: 'Spécialité Gestion et finance', dom: 'gestion', ico: 'GF' },
    { id: 'mercatique', nom: 'Spécialité Mercatique (marketing)', dom: 'gestion', ico: 'MK' },
    { id: 'rhc', nom: 'Spécialité Ressources humaines et communication', dom: 'gestion', ico: 'RH' },
    { id: 'sig', nom: "Spécialité Systèmes d'information de gestion", dom: 'gestion', ico: 'SI' }
  ]},
  /* Niveaux annoncés : avenir: true affiche « à venir ! » ; retirer cette mention quand des matières sont ajoutées */
  { id: 'bts', nom: 'BTS', avenir: true, matieres: [] },
  { id: 'dcg', nom: 'DCG', avenir: true, matieres: [] },
  { id: 'dscg', nom: 'DSCG', avenir: true, matieres: [] }
];
/* couleur de chaque matière = couleur de son domaine */
window.CATALOGUE.forEach(n => n.matieres.forEach(m => { m.c = window.DOMAINES[m.dom].c; }));
