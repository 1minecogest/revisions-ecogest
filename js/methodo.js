/* Fiches outils de l'onglet Méthodologie (communes à tous les chapitres).
   Une fiche : { id, titre, niv (texte libre), intro, etapes: [[titre, texte], …], astuce }
   Options : large: true (pleine largeur) ;
             tableau: { titre, groupes: [[nom, nb de colonnes]], sous: [sous-colonnes des groupes fusionnés], lignes: [[critère, consigne, cellules]] }
               (une cellule : 'texte' ou ['texte', nb de colonnes fusionnées]) ;
             exemple: { titre, doc, lignes: [[critère, réponse justifiée]] } */
window.METHODO = [
  { id: 'caracteriser', titre: 'Caractériser une organisation', niv: 'STMG · Thème 1 · Ch. 2', c: '#e0417a', large: true,
    intro: "« Caractériser », c'est décrire une organisation avec les critères du cours, en justifiant chaque réponse par un élément du document. Une réponse sans preuve tirée de l'annexe ne rapporte pas tous les points.",
    etapes: [
      ['Trouver la famille', "Entreprise privée, organisation publique (administration ou entreprise publique) ou organisation de la société civile ? Le but (lucratif ou non) et le propriétaire (particuliers, État, adhérents) tranchent."],
      ['Lire la grille ligne par ligne', "Pour chaque critère, cherche dans l'annexe l'indice qui y répond : statut (SARL, association…), effectif, adresse du siège, clients, financement…"],
      ['Justifier', "Critère + réponse + preuve : « L'organisation a un but lucratif car elle vend ses fromages pour réaliser des bénéfices (annexe 1). »"],
      ['Chiffrer et nommer', "Taille et ressources financières ou matérielles : recopie les chiffres. Ressources immatérielles et technologiques : donne leur nom (marque, logiciel, brevet…)."],
      ['Présenter en tableau', "Deux colonnes : critère | réponse justifiée. Si un critère n'est pas dans le document, écris « non précisé » plutôt que d'inventer."]
    ],
    tableau: { titre: 'La grille de caractérisation',
      groupes: [['Critère', 1], ['Entreprise privée', 1], ['Organisation publique', 2], ['Organisation de la société civile', 1]],
      sous: ['Administrations et collectivités territoriales', 'Entreprises publiques'],
      lignes: [
        ['But', '', ['Lucratif', 'Non lucratif', 'Lucratif', 'Non lucratif']],
        ['Finalités', '', ['Économique : réaliser du profit. Sociale, sociétale et environnementale (RSE)', ["Satisfaire l'intérêt collectif de toute la population : missions de service public, gestion des biens publics", 2], 'Satisfaire les adhérents et/ou la population en leur fournissant des services']],
        ['Secteur', '', ['Privé', 'Public', 'Public', 'Privé']],
        ["Secteur d'activité", 'à justifier', [['Primaire, secondaire ou tertiaire', 4]]],
        ['Taille', '', ['Effectif : moins de 10 salariés TPE · 10 à 249 PME · 250 à 4 999 ETI · 5 000 et plus GE', ['Effectif (nombre de fonctionnaires et de salariés)', 2], "Nombre d'adhérents, nombre d'actions menées…"]],
        ['Type de production', 'à justifier', ['Biens et services marchands', 'Services non marchands', 'Services marchands', 'Services non marchands']],
        ['Statut juridique', '', ['Entreprise individuelle ou sociétés (SA, SARL…)', 'Administrations publiques centrales, locales…', "EPIC (établissement public à caractère industriel et commercial), sociétés nationales, SEM (sociétés d'économie mixte)", 'Associations, syndicats, fondations, ONG']],
        ['Champ géographique', 'à justifier en précisant la zone', [['Local, régional, national ou international', 4]]],
        ['Nationalité', 'à justifier', [['Française ou étrangère (lieu du siège social)', 4]]],
        ['Ressources financières', 'à chiffrer', ['Apports en capital, emprunts, profits, subventions…', 'Recettes fiscales (impôts et taxes) et non fiscales (revenus du patrimoine…)', 'Apports en capital, emprunts, prix payés par les clients ou usagers…', 'Subventions, dons, sponsoring, cotisations, produits des activités…']],
        ['Ressources humaines', 'préciser le nombre de postes', ['Salariés', 'Fonctionnaires, élus', 'Salariés', 'Salariés et bénévoles']],
        ['Ressources matérielles', 'à lister et à chiffrer', [["Locaux, biens d'équipement, véhicules…", 4]]],
        ['Ressources immatérielles', 'à lister et à nommer', [['Image de marque, notoriété…', 4]]],
        ['Ressources technologiques', 'à lister et à nommer', [['Logiciel, brevet…', 4]]]
      ] },
    exemple: { titre: 'Exemple corrigé (organisation fictive)',
      doc: "Annexe 1 : La Fromagerie du Vercors est une SARL créée par deux associés. Son siège est à Villard-de-Lans (Isère). Ses 38 salariés fabriquent des fromages à partir du lait de fermes voisines, vendus dans les supermarchés de France et de Belgique. Les associés ont apporté 50 000 € et la SARL a emprunté 200 000 € pour acheter deux camions réfrigérés et une cave d'affinage. Sa marque « Vercors Gourmand » est connue dans la région ; elle a déposé un brevet pour un procédé d'affinage.",
      lignes: [
        ['Famille / but', "Entreprise privée à but lucratif : elle vend ses fromages pour réaliser des bénéfices."],
        ['Finalité', "Économique : faire du profit pour assurer sa pérennité."],
        ["Secteur d'activité", "Secondaire : elle transforme du lait (matière première) en fromages."],
        ['Type de production', "Biens marchands : des fromages vendus en supermarché."],
        ['Statut juridique', "SARL (société à responsabilité limitée)."],
        ['Taille', "PME : 38 salariés (entre 10 et 249)."],
        ['Champ géographique', "International : France et Belgique."],
        ['Nationalité', "Française : siège social à Villard-de-Lans."],
        ['Ressources financières', "Apports des associés (50 000 €) et emprunt (200 000 €)."],
        ['Ressources humaines', "38 salariés et les 2 associés."],
        ['Ressources matérielles', "2 camions réfrigérés, une cave d'affinage."],
        ['Ressources immatérielles', "La marque « Vercors Gourmand » et sa notoriété régionale."],
        ['Ressources technologiques', "Un brevet sur un procédé d'affinage."]
      ] },
    astuce: "Ne confonds pas « secteur » (privé / public) et « secteur d'activité » (primaire / secondaire / tertiaire) : ce sont deux lignes différentes de la grille." },
  { id: 'question', titre: 'Répondre à une question de management', niv: 'STMG', c: '#9a7b55',
    intro: "Au bac, chaque réponse s'appuie sur le dossier documentaire et sur les notions du cours.",
    etapes: [
      ['Lire la question', "Souligne le verbe de consigne et les mots-clés : ils disent ce qu'on attend et sur quoi."],
      ['Repérer la notion', "Demande-toi quelle notion du cours est visée (ex. : ressources, cadre juridique, structure)."],
      ['Chercher dans les annexes', "Relève les éléments du document qui illustrent la notion, avec le numéro de l'annexe."],
      ['Rédiger', "Une idée par paragraphe : notion du cours + justification + exemple tiré de l'annexe."],
      ['Relire', "Vérifie que tu as bien répondu à la question posée, avec des phrases complètes."]
    ],
    astuce: "Formule type : « D'après l'annexe 2, l'organisation dispose de ressources matérielles, comme ses locaux et ses véhicules. »" },
  { id: 'consignes', titre: 'Comprendre les verbes de consigne', niv: 'STMG', c: '#9a7b55',
    intro: "Le verbe de consigne indique le travail attendu : ne pas le respecter coûte des points.",
    etapes: [
      ['Identifier / repérer', "Nommer l'élément demandé et le relever dans le document, sans long développement."],
      ['Caractériser', "Décrire avec des critères précis du cours (ex. : forme juridique, finalité, taille)."],
      ['Justifier', "Donner la raison avec un argument du cours et une preuve tirée du document."],
      ['Expliquer', "Faire comprendre le pourquoi et le comment, en enchaînant cause et conséquence."],
      ['Montrer que', "La conclusion est donnée : il faut la démontrer avec des arguments et des exemples."],
      ['Analyser', "Décomposer une situation en éléments, puis les relier aux notions du cours."]
    ],
    astuce: "Si la question dit « justifier », une réponse sans exemple tiré du document est incomplète." },
  { id: 'ressources', titre: 'Repérer les ressources dans un document', niv: 'STMG · Thème 1', c: '#9a7b55',
    intro: "Pour classer une ressource, pose-toi les bonnes questions dans l'ordre.",
    etapes: [
      ["C'est une personne ?", 'Ressource humaine (salariés, bénévoles, dirigeants).'],
      ["C'est de l'argent ?", 'Ressource financière (apports, emprunts, subventions).'],
      ['On peut le toucher ?', 'Ressource matérielle (locaux, machines, véhicules).'],
      ["Ça n'a pas d'existence physique ?", 'Ressource immatérielle (marque, site internet, réputation).'],
      ['Ça vient de la technologie et ça distingue des concurrents ?', 'Ressource technologique, qui fait partie des immatérielles (brevet, logiciel).']
    ],
    astuce: "Présente ta réponse en tableau : type de ressource, élément de l'annexe, justification." }
];
