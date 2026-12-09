/* Niveaux et matières proposés sur la page d'accueil.
   Chaque chapitre indique son niveau (niv) et sa matière (mat) avec les identifiants ci-dessous.
   Code couleur « fiches bristol » par FAMILLE de savoirs (et non par matière) :
     palette « pastel doux » (choisie par l'enseignant·e) : rose = management · jaune = sciences de gestion et enseignements spécifiques · bleu = économie · vert = droit
     neutre (kraft) = méthodologie et pages générales (logo dans son rouge d'origine).
   c : couleur principale · txt : couleur du texte (si c est trop clair) · on : texte posé sur c · logo : teinte du logo · hl : surligneur · bg / grid : fond très clair et carreaux des fiches */
window.DOMAINES = {
  management: { nom: 'Management', c: '#e0417a', hl: '#ff9cc6', bg: '#fff7fa', grid: '#f6dfe9' },
  gestion: { nom: 'Sciences de gestion', c: '#f6d365', txt: '#6b5300', on: '#4a3a00', logo: '#e6b520', hl: '#fbe08a', bg: '#fffbea', grid: '#f4e8c2' },
  eco: { nom: 'Économie', c: '#9cc9f5', txt: '#1f4f8f', on: '#12355e', logo: '#6fa8e8', hl: '#b9d9fb', bg: '#f4f9ff', grid: '#dce8f6' },
  droit: { nom: 'Droit', c: '#a3d9b8', txt: '#1b6a43', on: '#114a2c', logo: '#6fbf8f', hl: '#bfe8cf', bg: '#f3fbf6', grid: '#d6ede0' },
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
/* Rubrique « Qui sommes-nous ? » de l'accueil */
window.EQUIPE = {
  lieu: 'Basés en Alsace',
  membres: [
    { prenom: 'Margaux', role: "Professeure d'économie-gestion", dom: 'management' },
    { prenom: 'Alexandre', role: 'Expert-comptable mémorialiste', dom: 'gestion' }
  ],
  mission: "Les élèves et les étudiants manquent souvent de contenus simples et ludiques pour réviser sur les réseaux. On change ça, une minute à la fois !"
};
