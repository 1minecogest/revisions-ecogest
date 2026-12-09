/* Plan officiel (BO) de chaque matière, affiché sur l'accueil.
   Clé : 'niveau/matière' (identifiants de catalogue.js).
   Chaque question : [numéro, intitulé]. Un chapitre s'y rattache avec  q: 'numéro'  dans son fichier
   (ex. t1c1.js : q: '1.1'). Les questions sans chapitre s'affichent « à venir ». */
window.PROGRAMMES = {
  '1re/management': [
    { t: 'Thème 1 : À la rencontre du management des organisations', q: [
      ['1.1', "Pourquoi est-il nécessaire d'organiser l'action collective ?"],
      ['1.2', 'Comment appréhender la diversité des organisations ?'],
      ['1.3', "Qu'est-ce que le management des organisations ?"],
      ['1.4', "Comment le management permet-il de répondre aux changements de l'environnement ?"]]},
    { t: 'Thème 2 : Le management stratégique, du diagnostic à la fixation des objectifs', q: [
      ['2.1', "Qu'est-ce que la stratégie ?"],
      ['2.2', 'Comment élaborer le diagnostic stratégique ?'],
      ['2.3', 'Comment interpréter le diagnostic et le traduire en objectifs ?'],
      ['2.4', 'Comment évaluer les objectifs et les pratiques ?']]},
    { t: 'Thème 3 : Les choix stratégiques des organisations', q: [
      ['3.1', 'Quelles options stratégiques pour les entreprises ?'],
      ['3.2', 'Les stratégies des organisations publiques : quelles spécificités ?'],
      ['3.3', 'Les organisations de la société civile peuvent-elles se passer de stratégie ?']]}
  ],
  '1re/sdgn': [
    { t: "Thème 1 : De l'individu à l'acteur", q: [
      ['1.1', "Comment définir les différents types d'organisation ?"],
      ['1.2', 'Comment un individu devient-il acteur dans une organisation ?'],
      ['1.3', 'Comment concilier gestion efficace des ressources humaines et coût du travail ?']]},
    { t: 'Thème 2 : Numérique et intelligence collective', q: [
      ['2.1', "En quoi les technologies transforment-elles l'information en ressource ?"],
      ['2.2', "Comment le partage de l'information contribue-t-il à l'émergence d'une « intelligence collective » ?"],
      ['2.3', "Le numérique crée-t-il de l'agilité ou de la rigidité organisationnelle ?"]]},
    { t: 'Thème 3 : Création de valeur et performance', q: [
      ['3.1', 'Peut-on mesurer la contribution de chaque acteur à la création de valeur ?'],
      ['3.2', 'La création de valeur conduit-elle toujours à une performance globale ?']]},
    { t: 'Thème 4 : Temps et risque', q: [
      ['4.1', "Quelle prise en compte du temps dans la gestion de l'organisation ?"],
      ['4.2', "L'amélioration de la performance est-elle sans risque ?"]]}
  ],
  '1re/eco-droit': [
    { t: "Droit · Thème 1 : Qu'est-ce que le droit ?", q: [
      ['D1.1', 'Le droit et les fonctions politiques du droit'], ['D1.2', 'La règle de droit'], ['D1.3', 'Les sources du droit']]},
    { t: 'Droit · Thème 2 : Comment le droit permet-il de régler un litige ?', q: [
      ['D2.1', 'Le litige'], ['D2.2', 'La preuve'], ['D2.3', 'Le recours au juge']]},
    { t: 'Droit · Thème 3 : Qui peut faire valoir ses droits ?', q: [
      ['D3.1', 'La personne juridique'], ['D3.2', "La capacité et l'incapacité"], ['D3.3', 'Le patrimoine']]},
    { t: 'Droit · Thème 4 : Quels sont les droits reconnus aux personnes ?', q: [
      ['D4.1', 'Les droits extrapatrimoniaux'], ['D4.2', 'Le droit de propriété']]},
    { t: 'Économie · Thème 1 : Quelles sont les grandes questions économiques et leurs grands enjeux ?', q: [
      ['E1.1', 'Les agents économiques et les différents types de biens et services'],
      ['E1.2', 'Les décisions du consommateur et du producteur'], ['E1.3', 'Les échanges économiques']]},
    { t: 'Économie · Thème 2 : Comment la richesse se crée-t-elle et se répartit-elle ?', q: [
      ['E2.1', 'La combinaison des facteurs de production'],
      ['E2.2', 'La mesure de la production et ses prolongements'], ['E2.3', 'La dynamique de la répartition des revenus']]},
    { t: "Économie · Thème 3 : Comment les ménages décident-ils d'affecter leur revenu ?", q: [
      ['E3.1', "L'arbitrage entre consommation et épargne"], ['E3.2', "Le pouvoir d'achat des ménages"],
      ['E3.3', 'La structure de consommation des ménages']]},
    { t: "Économie · Thème 4 : Quels modes de financement de l'activité économique ?", q: [
      ['E4.1', 'La situation des agents économiques'], ['E4.2', "Les modalités de financement de l'activité économique"]]},
    { t: 'Économie · Thème 5 : Les marchés des biens et services sont-ils concurrentiels ?', q: [
      ['E5.1', 'Le degré de concurrence selon les marchés'], ['E5.2', "Les stratégies pour dépasser l'intensité concurrentielle"]]}
  ],
  'term/msgn': [
    { t: "Thème 1 : Les organisations et l'activité de production de biens et de services", q: [
      ['1.1', 'Quels produits ou quels services pour quels besoins ?'],
      ['1.2', 'Quelles ressources pour produire ?'],
      ['1.3', "Quels choix d'organisation de la production pour concilier flexibilité, qualité et maîtrise des coûts ?"],
      ['1.4', 'Les transformations numériques, une chance pour la production ?'],
      ['1.5', 'Comment assurer un fonctionnement cohérent des organisations ?']]},
    { t: 'Thème 2 : Les organisations et les acteurs', q: [
      ['2.1', "Comment fédérer les acteurs de l'organisation ?"],
      ['2.2', 'Les transformations numériques, vecteur d’amélioration de la relation avec les clients et usagers ?'],
      ['2.3', 'Communique-t-on de la même manière avec tous les acteurs ?']]},
    { t: 'Thème 3 : Les organisations et la société', q: [
      ['3.1', "Les organisations peuvent-elles s'affranchir des questions de société ?"],
      ['3.2', "Les changements de modes de vie s'imposent-ils aux organisations ?"],
      ['3.3', 'Les transformations numériques, de nouvelles responsabilités pour les organisations ?'],
      ['3.4', 'Quelles relations entre les organisations et leur écosystème ?']]}
  ],
  'term/gestion-finance': [
    { t: 'Thème 1 : Appliquer les règles comptables', q: [
      ['1.1', "Qu'est-ce qu'un système d'information comptable et que lui apportent les technologies numériques ?"],
      ['1.2', 'Acheter et vendre, quelle traduction comptable ?'],
      ['1.3', 'Investir, quelle traduction comptable ?'],
      ['1.4', 'Quelles sont les conditions pour communiquer une information comptable fidèle ?']]},
    { t: "Thème 2 : Analyser la situation de l'entreprise", q: [
      ['2.1', 'Mesurer la performance, des approches multiples ?'],
      ['2.2', "Quelle structure financière pour assurer la pérennité de l'entreprise ?"]]},
    { t: 'Thème 3 : Accompagner la prise de décision', q: [
      ['3.1', "Quels critères d'arbitrage entre les modalités de financement de l'organisation ?"],
      ['3.2', 'Optimiser la trésorerie, une nécessité ?'],
      ['3.3', "L'affectation du résultat, un choix qui engage l'avenir ?"],
      ['3.4', "Qu'apporte l'analyse des coûts à la prise de décision ?"]]}
  ],
  'term/mercatique': [
    { t: "Thème 1 : La définition de l'offre", q: [
      ['1.1', "La personnalisation de l'offre est-elle incontournable ?"],
      ['1.2', "Toute consommation crée-t-elle de l'expérience ?"],
      ['1.3', 'Le prix, entre raison et illusion ?']]},
    { t: "Thème 2 : La distribution de l'offre", q: [
      ['2.1', "Distribution de l'offre : peut-on se passer d'intermédiaires ?"],
      ['2.2', 'Le consommateur dicte-t-il les choix de distribution ?'],
      ['2.3', 'Les technologies numériques, une autre manière de penser la distribution ?']]},
    { t: "Thème 3 : La communication de l'offre", q: [
      ['3.1', "Communiquer : quelle visibilité et quels médias pour valoriser l'offre ?"],
      ['3.2', 'Comment enrichir la relation client grâce au numérique ?']]}
  ],
  'term/rhc': [
    { t: "Thème 1 : Les compétences au service de l'organisation et l'organisation au service des compétences", q: [
      ['1.1', "Le recrutement suffit-il pour répondre aux besoins en compétences de l'organisation ?"],
      ['1.2', 'Peut-on tout évaluer dans le travail ?'],
      ['1.3', "La gestion des compétences et des talents permet-elle de garantir l'employabilité ?"]]},
    { t: 'Thème 2 : Des facteurs de motivation et de satisfaction : qualité de vie au travail', q: [
      ['2.1', 'La recherche du mieux vivre au travail est-elle compatible avec les objectifs de performance ?'],
      ['2.2', 'Les obligations en matière de santé et de sécurité au travail constituent-elles des atouts ?'],
      ['2.3', "La rémunération individuelle suffit-elle à reconnaître et valoriser l'individu au travail ?"]]},
    { t: "Thème 3 : La recherche de cohésion, un levier d'amélioration des performances", q: [
      ['3.1', 'Les tensions professionnelles peuvent-elles renforcer la cohésion ?'],
      ['3.2', 'À quelles conditions le dialogue social peut-il renforcer durablement la cohésion ?'],
      ['3.3', "Comment la communication participe-t-elle à la cohésion et à la performance de l'organisation ?"]]}
  ],
  'term/sig': [
    { t: 'Thème 1 : Organisation et numérisation', q: [
      ['1.1', "Comment l'organisation se structure-t-elle pour gérer l'information ?"],
      ['1.2', 'Les évolutions numériques sont-elles exemptes de risques ?']]},
    { t: "Thème 2 : Management du système d'information et performance", q: [
      ['2.1', "Comment la fonction SI accompagne-t-elle les choix de l'organisation ?"],
      ['2.2', "En quoi un projet de système d'information est-il une réponse au besoin d'évolution de l'organisation ?"]]},
    { t: 'Thème 3 : Information, action et décision', q: [
      ['3.1', "Comment peut-on produire de l'information à partir de données ?"],
      ['3.2', 'La résolution de tous les problèmes de gestion est-elle automatisable ?']]},
    { t: "Thème 4 : Système d'information et échange", q: [
      ['4.1', 'La standardisation favorise-t-elle la circulation des informations ?'],
      ['4.2', 'Comment les technologies réseaux répondent-elles aux besoins de collaboration ?']]}
  ],
  'term/eco-droit': [
    { t: 'Droit · Thème 5 : Quel est le rôle du contrat ?', q: [
      ['D5.1', 'La formation du contrat'], ['D5.2', "L'exécution du contrat"]]},
    { t: "Droit · Thème 6 : Qu'est-ce qu'être responsable ?", q: [
      ['D6.1', 'Le dommage réparable'], ['D6.2', 'Les différents régimes de responsabilité'], ['D6.3', "Les moyens d'exonération"]]},
    { t: 'Droit · Thème 7 : Comment le droit encadre-t-il le travail salarié ?', q: [
      ['D7.1', 'Le contrat de travail'], ['D7.2', 'La rupture du contrat de travail'], ['D7.3', 'Les libertés individuelles et collectives']]},
    { t: 'Droit · Thème 8 : Dans quel cadre et comment entreprendre ?', q: [
      ['D8.1', "L'entreprise individuelle"], ['D8.2', 'La société commerciale'],
      ['D8.3', 'Le respect de la concurrence'], ['D8.4', 'Les partenariats contractuels']]},
    { t: "Économie · Thème 6 : Comment l'État peut-il intervenir dans l'économie ?", q: [
      ['E6.1', "L'intervention de l'État"], ['E6.2', "Défaillances des marchés et intervention de l'État"],
      ['E6.3', "Les politiques économiques de l'État et de l'Europe"], ['E6.4', 'Les politiques sociales']]},
    { t: "Économie · Thème 7 : Quelle est l'influence de l'État sur l'évolution de l'emploi et du chômage ?", q: [
      ['E7.1', 'Activité et chômage'], ['E7.2', "L'offre et la demande de travail"], ['E7.3', "Politiques de l'emploi"]]},
    { t: 'Économie · Thème 8 : Comment organiser le commerce international dans un contexte de mondialisation ?', q: [
      ['E8.1', 'Les transformations du commerce mondial'], ['E8.2', 'Des politiques commerciales divergentes'],
      ['E8.3', 'Une organisation mondiale pour gérer les différends entre États dans les échanges internationaux']]},
    { t: 'Économie · Thème 9 : Comment concilier la croissance économique et le développement durable ?', q: [
      ['E9.1', "Les sources d'une croissance économique soutenable"],
      ['E9.2', 'La réduction de la pauvreté et le rôle de l’éducation et de la formation']]}
  ]
};
