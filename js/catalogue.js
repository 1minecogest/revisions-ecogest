/* Niveaux et matières proposés sur la page d'accueil.
   Chaque chapitre indique son niveau (niv) et sa matière (mat) avec les identifiants ci-dessous.
   Code couleur « fiches bristol » par FAMILLE de savoirs (et non par matière) :
     rose = management · jaune = sciences de gestion et enseignements spécifiques · bleu = économie · vert = droit
     neutre (kraft) = méthodologie et pages générales (logo dans son rouge d'origine).
   c : couleur principale · txt : couleur du texte (si c est trop clair) · on : texte posé sur c · logo : teinte du logo · hl : surligneur · bg / grid : fond très clair et carreaux des fiches */
window.DOMAINES = {
  management: { nom: 'Management', c: '#e0417a', hl: '#ff9cc6', bg: '#fff7fa', grid: '#f6dfe9' },
  gestion: { nom: 'Sciences de gestion', c: '#f7b500', txt: '#5c4300', on: '#3d2c00', logo: '#f0a800', hl: '#ffd84a', bg: '#fffcee', grid: '#f5e9bf' },
  eco: { nom: 'Économie', c: '#86b8f2', txt: '#1f4f8f', on: '#13335e', logo: '#5f9de6', hl: '#a9cdff', bg: '#f6f9ff', grid: '#dde7f7' },
  droit: { nom: 'Droit', c: '#86d8ab', txt: '#1b6a43', on: '#0f412a', logo: '#4fbd84', hl: '#a8e9c4', bg: '#f5fbf7', grid: '#d8eee1' },
  neutre: { nom: 'Méthodologie', c: '#e50000', hl: '#ffb8b0', bg: '#fbf9f6', grid: '#ece5db', ui: '#9a7b55' }
};
window.CATALOGUE = [
  { id: '1re', nom: '1re STMG', matieres: [
    { id: 'management', nom: 'Management', dom: 'management', ico: 'M' },
    { id: 'sdgn', nom: 'Sciences de gestion et numérique', dom: 'gestion', ico: 'SG' },
    { id: 'eco-droit', nom: 'Économie-droit', dom: 'eco', dom2: 'droit', ico: 'ÉD' }
  ]},
  { id: 'term', nom: 'Terminale STMG', matieres: [
    { id: 'msgn', nom: 'Management, sciences de gestion et numérique', dom: 'management', ico: 'MS' },
    { id: 'eco-droit', nom: 'Économie-droit', dom: 'eco', dom2: 'droit', ico: 'ÉD' },
    { id: 'gestion-finance', nom: 'Gestion et finance', sous: 'Enseignement spécifique', dom: 'gestion', ico: 'GF' },
    { id: 'mercatique', nom: 'Mercatique (marketing)', sous: 'Enseignement spécifique', dom: 'gestion', ico: 'MK' },
    { id: 'rhc', nom: 'Ressources humaines et communication', sous: 'Enseignement spécifique', dom: 'gestion', ico: 'RH' },
    { id: 'sig', nom: "Systèmes d'information de gestion", sous: 'Enseignement spécifique', dom: 'gestion', ico: 'SI' }
  ]},
  /* Niveaux annoncés : avenir: true affiche « à venir ! » ; retirer cette mention quand des matières sont ajoutées */
  { id: 'bts', nom: 'BTS', avenir: true, matieres: [] },
  { id: 'dcg', nom: 'DCG', avenir: true, matieres: [] },
  { id: 'dscg', nom: 'DSCG', avenir: true, matieres: [] }
];
/* couleur de chaque matière = couleur de sa famille (économie-droit : bleu et vert) */
window.CATALOGUE.forEach(n => n.matieres.forEach(m => { const d = window.DOMAINES[m.dom]; m.c = d.c; m.ct = d.txt || ''; m.on = d.on || ''; if (m.dom2) m.c2 = window.DOMAINES[m.dom2].c; }));
/* Texte « Qui sommes-nous ? » de l'accueil (à personnaliser) */
window.PRESENTATION = "Ce site est préparé par des professeurs d'économie-gestion, pour t'aider à réviser à ton rythme. [Présentation à compléter : prénoms, matières, établissement…]";
