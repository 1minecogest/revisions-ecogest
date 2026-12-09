/* Fiches outils de l'onglet Méthodologie (communes à tous les chapitres).
   Chaque fiche s'ouvre comme un onglet repliable, avec trois volets :
     - « Fiche synthétique » : champ  visuel  (mêmes blocs que les fiches de révision, voir js/visuel.js),
       dessinée aux couleurs de la méthodologie et exportable pour Instagram / TikTok (outils/exporter-fiches.js) ;
     - « Méthode détaillée » : intro, etapes [[titre, texte], …], tableau, astuce ;
     - « Exemple corrigé » : exemple.
   tableau: { titre, groupes: [[nom, nb de colonnes]], sous: [sous-colonnes des groupes fusionnés], lignes: [[critère, consigne, cellules]] }
     (une cellule : 'texte' ou ['texte', nb de colonnes fusionnées])
   exemple: { titre, doc, lignes: [[critère, réponse justifiée]] } */
window.METHODO = [
  { id: 'caracteriser', titre: 'Caractériser une organisation', niv: 'STMG · Thème 1 · Ch. 2', c: '#9a7b55',
    resume: "La méthode en 5 étapes, la grille du cours et un exemple corrigé.",
    visuel: [
      { cover: true, sous: 'La méthode pour répondre au bac', points: [
        "Trouver la ==famille== de l'organisation",
        "Passer la ==grille== critère par critère",
        "==Justifier== avec le document"] },
      { titre: "Caractériser, c'est quoi ?", blocs: [
        { p: "Décrire une organisation avec les ==critères du cours==, sans en oublier." },
        { box: 'La formule', t: "**Critère** + **réponse** + ==preuve tirée du document==." },
        { p: "Ex. : « But **lucratif** car elle vend ses fromages pour faire des ==bénéfices== (annexe 1). »" }] },
      { titre: 'Étape 1 : la famille', blocs: [
        { grid: [
          { t: 'Entreprise privée', c: '#e0417a', d: 'but ==lucratif== · biens et services marchands' },
          { t: 'Organisation publique', c: '#3b82f6', d: "==intérêt général== · services non marchands" },
          { t: 'Société civile', c: '#1fae6a', d: 'but ==non lucratif== · associations, syndicats, ONG' }] },
        { p: "Piège : une **entreprise publique** (EDF, SNCF) est ==lucrative== et marchande." }] },
      { titre: 'Étape 2 : la grille (1/2)', blocs: [
        { table: { head: ['Critère', 'Ce que je note'], rows: [
          ['Type', 'privée · publique · OSC'],
          ['But', 'lucratif ou ==non lucratif=='],
          ['Finalités', 'économique · sociale · sociétale · intérêt général'],
          ['Secteur', 'privé ou public'],
          ['Activité', 'biens ou services · ==marchande== ou non'],
          ["Secteur d'activité", 'primaire · secondaire · tertiaire'],
          ['Statut juridique', 'SA, SARL · administration · association']] } }] },
      { titre: 'Étape 2 : la grille (2/2)', blocs: [
        { table: { head: ['Critère', 'Ce que je note'], rows: [
          ['Taille', 'TPE · PME · ETI · GE'],
          ['Champ géographique', 'local · régional · national · international'],
          ['Nationalité', 'pays du ==siège social=='],
          ['Ressources', 'humaines · financières · matérielles · immatérielles · technologiques']] } }] },
      { titre: 'Focus sur les ressources', blocs: [
        { li: [
          "**Humaines** : les personnes qui ==travaillent== pour l'organisation (salariés, fonctionnaires, bénévoles). → **compter** les postes.",
          "**Financières** : l'argent pour fonctionner et investir (apports, emprunts, bénéfices, subventions, dons). → **chiffrer** avec l'unité.",
          "**Matérielles** : ce qu'on peut ==toucher== (locaux, machines, véhicules). → **lister** et chiffrer.",
          "**Immatérielles** : sans existence physique (marque, notoriété, savoir-faire). → **nommer**.",
          "**Technologiques** : issues de la technologie (logiciels, brevets). → **nommer**."] }] },
      { titre: 'Focus sur la taille', blocs: [
        { p: "Pour une entreprise, on compte le ==nombre de salariés== :" },
        { grid: [
          { t: 'TPE', d: 'moins de ==10== salariés' },
          { t: 'PME', d: 'de 10 à ==249== salariés' },
          { t: 'ETI', d: 'de 250 à ==4 999== salariés' },
          { t: 'GE', d: '==5 000== salariés ou plus' }] },
        { p: "Pour une **association** : nombre d'==adhérents==, de bénévoles, d'actions menées." }] },
      { titre: 'Les pièges à éviter', blocs: [
        { li: [
          "Confondre **secteur** (privé / public) et **secteur d'activité** (primaire…).",
          "Répondre ==sans preuve== du document.",
          "Oublier de ==chiffrer== (effectif, montants).",
          "Inventer : si l'info manque, écris ==« non précisé »==.",
          "**Collaborateurs = salariés**. Ce ne sont **pas** des actionnaires, et les clients ne sont pas des ressources humaines.",
          "Le ==chiffre d'affaires== n'est **pas** une ressource financière.",
          "Entreprise privée : n'oublie pas la ==finalité économique==.",
          "Utilise toujours les ==chiffres les plus récents==, sauf consigne contraire.",
          "Donne toujours ==l'unité== : « capital : 635 » ne veut rien dire, écris « 635 millions d'euros »."] }] }
    ],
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
    astuce: "Ne confonds pas « secteur » (privé / public) et « secteur d'activité » (primaire / secondaire / tertiaire) : ce sont deux lignes différentes de la grille." }
];
