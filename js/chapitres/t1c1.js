/* Management 1re STMG · Thème 1 · Chapitre 1 : L'organisation de l'action collective
   Pour ajouter un chapitre : copier ce fichier, changer id / titres / contenus,
   puis l'ajouter dans index.html (une ligne <script src="js/chapitres/xxx.js">).
   QCM : la PREMIÈRE option (c) est la bonne réponse ; l'ordre est mélangé à l'affichage.
   Règle : la bonne réponse ne doit jamais être la plus longue (vérifié par tests/verifier-qcm.js). */
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  id: 't1c1',
  niv: '1re',
  mat: 'management',
  q: '1.1', // question du programme officiel (js/programmes.js)
  matiere: 'Management · 1re STMG',
  theme: 'Thème 1 : À la rencontre du management des organisations',
  court: 'Ch. 1 · Action collective',
  titre: "L'organisation de l'action collective",
  capacite: 'Articuler action individuelle et action collective',
  notions: ['Action collective', 'Objectifs', 'Intérêts individuels et collectifs', 'Groupe organisé', 'Organisation', 'Cadre juridique', 'Ressources : humaines, financières, matérielles, immatérielles, technologiques'],
  intro: "Seul, on avance à son rythme ; à plusieurs, on peut aller plus loin. Ce chapitre montre comment des personnes qui partagent un même but passent du « chacun pour soi » à un projet commun, puis à une véritable organisation, reconnue par la loi et dotée de moyens pour fonctionner.",
  essentiel: [
    "Agir seul, c'est viser son propre but avec ses propres moyens ; agir collectivement, c'est unir ses efforts à ceux d'autres personnes pour un but partagé.",
    "Chaque membre garde ses attentes personnelles : le groupe doit les concilier avec l'intérêt de tous, ce qui crée parfois des tensions.",
    "Bien organisé, un groupe fait mieux qu'une personne seule : il additionne les moyens, se partage le travail et laisse chacun se spécialiser.",
    "Quand le projet doit durer (pérennité), le groupe devient une organisation : existence légale (statuts, formalités, obligations) et structure (organigramme).",
    "Pour fonctionner, l'organisation utilise des ressources en quantité limitée : humaines, financières, matérielles, immatérielles et technologiques."
  ],
  sections: [
    { n: 'I', t: 'Agir seul ou agir ensemble', parts: [
      { t: "A. Deux façons d'agir", html:
        "<p>On parle d'<mark>action individuelle</mark> quand une personne agit <b>par elle-même</b>, pour atteindre <b>son propre but</b> et servir ses propres intérêts.</p><p class=\"exr\"><b>Exemple réel</b> En août 2018, Greta Thunberg, 15 ans, manifeste <b>seule</b> devant le Parlement suédois pour réclamer des mesures contre le changement climatique.</p><p>Il y a <mark>action collective</mark> dès que <b>plusieurs personnes unissent leurs efforts</b> pour un <b>but partagé</b>.</p><p class=\"exr\"><b>Exemple réel</b> Quelques mois plus tard, des centaines de milliers de jeunes dans le monde la rejoignent pour les « grèves pour le climat » (Fridays for Future).</p><p>Chacun y garde pourtant ses propres attentes : défendre une cause, se faire entendre, être avec ses amis… Le groupe doit donc <b>concilier l'intérêt de chacun et l'intérêt de tous</b>, ce qui n'est pas simple quand ils <b>s'opposent</b>.</p>" },
      { t: "B. Pourquoi s'organiser à plusieurs ?", html:
        "<p>Un groupe qui partage un objectif a tout intérêt à se répartir les rôles : on parle d'<mark>action collective organisée</mark>. Elle donne de meilleurs résultats qu'une personne seule, pour trois raisons :</p><ul><li><b>Des moyens additionnés</b> : chaque membre met en commun ses savoir-faire, son temps, et parfois de l'argent.</li><li><b>Un travail partagé</b> : en se divisant les tâches, le groupe avance plus vite.</li><li><b>La spécialisation</b> : chacun se concentre sur ce qu'il fait le mieux, et le résultat est de meilleure qualité.</li></ul><p class=\"exr\"><b>Exemple réel</b> Les <b>Restos du Cœur</b>, lancés par Coluche en 1985, reposent sur des milliers de bénévoles qui se partagent la collecte des dons, le tri des produits et la distribution de l'aide alimentaire.</p>" }
    ]},
    { n: 'II', t: "De l'action collective à l'organisation", parts: [
      { t: 'A. Une existence reconnue par la loi', html:
        "<p>Quand un groupe veut que son projet <b>dure</b> (on parle de <mark>pérennité</mark>), il se transforme en organisation.</p><p class=\"exr\"><b>Exemple réel</b> Les Restos du Cœur se sont constitués en <b>association</b> (loi 1901), ce qui leur permet d'agir depuis plus de 40 ans.</p><p>Il se dote alors d'un <mark>cadre juridique</mark> : la loi le reconnaît officiellement, il a ses propres <b>droits</b> et <b>devoirs</b>, et des <b>règles</b> précisent comment il fonctionne.</p><ul><li><b>Avant sa naissance</b> : les fondateurs écrivent les <mark>statuts</mark>, un document <b>obligatoire</b> qui pose les règles de fonctionnement.</li><li><b>À sa naissance</b> : des formalités sont à accomplir, par exemple l'<b>immatriculation</b> par le guichet unique de l'INPI ou, pour une entreprise, l'inscription au <b>registre du commerce et des sociétés (RCS)</b>.</li><li><b>Tout au long de son existence</b> : elle respecte des règles <b>comptables, fiscales et sociales</b> ; sinon, elle s'expose à des <b>sanctions</b>.</li><li><b>Ce qu'elle y gagne</b> : le droit la <b>protège</b> (face à la concurrence déloyale, pour ses inventions et ses créations…), elle inspire <b>confiance</b> à ses partenaires et ses règles lui assurent un <b>fonctionnement stable</b>.</li></ul><p>Chaque type d'organisation a ses propres <mark>formes juridiques</mark> : <b>entreprises</b> (SARL, SAS, SA…), <b>organisations publiques</b> (communes, établissements publics…), <b>organisations de la société civile</b> (associations, syndicats…).</p>" },
      { t: 'B. Une structure pour coordonner le travail', html:
        "<p>La <mark>structure</mark>, c'est la manière dont l'organisation <b>partage le travail</b> entre ses membres et <b>accorde leurs actions</b> entre elles. Elle comporte le plus souvent plusieurs <b>niveaux hiérarchiques</b>. Les dirigeants la dessinent, mais chaque membre la façonne aussi par sa façon de travailler.</p><p>On la représente par un schéma : l'<mark>organigramme</mark>.</p><p>Se structurer rend l'action collective plus efficace, car cela permet de :</p><ul><li>préciser <b>qui décide</b> et <b>qui a autorité sur qui</b>, pour éviter les ordres contradictoires ;</li><li>attribuer à chacun ses <b>tâches</b> et ses <b>responsabilités</b> ;</li><li>faire <b>circuler l'information</b>, pour diriger, motiver et échanger avec les membres.</li></ul>" }
    ]},
    { n: 'III', t: "Les ressources de l'organisation", parts: [
      { t: '', html:
        "<p>Les <mark>ressources</mark> regroupent tout ce que l'organisation peut utiliser pour atteindre ses objectifs. Elles sont <b>limitées</b> et <b>varient</b> d'une organisation à l'autre.</p><p class=\"exr\"><b>Exemple réel</b> Les Restos du Cœur fonctionnent surtout grâce aux dons et aux bénévoles, alors qu'un groupe comme LVMH emploie plus de 200 000 salariés dans le monde.</p>" }
    ]}
  ],
  ressources: [
    { n: 'Humaines', c: '#e8467f', d: "Les personnes qui font vivre l'organisation par leur travail ou leur engagement.", ex: 'salariés, bénévoles, dirigeants' },
    { n: 'Financières', c: '#d4a400', d: "L'argent dont l'organisation dispose pour payer ses dépenses courantes et financer ses projets.", ex: 'apports, emprunts, subventions' },
    { n: 'Matérielles', c: '#3b82f6', d: "Les biens physiques, que l'on peut toucher, utilisés par l'organisation.", ex: 'locaux, ordinateurs, véhicules' },
    { n: 'Immatérielles', c: '#8b5cf6', d: "Ce qui a de la valeur sans pouvoir se toucher. On y range aussi les ressources technologiques.", ex: 'marque, site internet' },
    { n: 'Technologiques', c: '#0bb3c9', d: "Les savoir-faire et outils techniques qui donnent à l'organisation une longueur d'avance.", ex: 'brevet, logiciel' }
  ],
  vocab: [
    { m: 'Action collective', d: "Projet mené par plusieurs personnes qui partagent un même but. En unissant leurs forces, elles servent mieux leurs intérêts personnels et ceux du groupe que si chacune agissait de son côté." },
    { m: 'Cadre juridique', d: "Ensemble des règles de droit (lois, règlements, normes) qui encadrent toute la vie d'une organisation, de sa création à sa disparition. Il fixe les droits et les devoirs des membres, ainsi que la façon dont l'organisation est dirigée et dont les décisions sont prises et contrôlées." },
    { m: 'Intérêts individuels', d: "Ce qu'une personne espère obtenir pour elle-même, selon ses besoins et ses motivations." },
    { m: 'Intérêts collectifs', d: "Ce que le groupe ou l'organisation, dans son ensemble, cherche à obtenir." },
    { m: 'Objectif', d: "But précis que l'on veut atteindre." },
    { m: 'Organisation', d: "Groupe de personnes qui coopèrent de façon structurée, selon une organisation du travail qui peut évoluer, et qui utilisent des ressources pour atteindre des buts communs. Elle respecte un cadre juridique." },
    { m: 'Ressources', d: "Tous les moyens (humains, financiers, matériels, immatériels et technologiques) qu'une organisation utilise pour fonctionner, atteindre ses objectifs et durer." }
  ],
  /* Fiche de révision visuelle (onglet « Fiche de révision », images pour Instagram / TikTok).
     ==…== surligne, **…** met en gras. Voir js/visuel.js pour les types de blocs. */
  visuel: [
    { cover: true, sous: "Pourquoi est-il nécessaire d'organiser l'action collective ?", points: [
      "Action ==individuelle== ou ==collective==",
      "Le passage à l'==organisation==",
      "Les 5 ==ressources=="] },
    { titre: 'Seul ou à plusieurs ?', blocs: [
      { duo: [
        { t: 'Individuelle', d: "On agit ==par soi-même==, **pour son propre but**." },
        { t: 'Collective', d: "**Plusieurs personnes** unissent leurs efforts pour un ==but partagé==." }] },
      { box: 'Attention', t: "Le groupe doit ==concilier l'intérêt de chacun et l'intérêt de tous== : ils peuvent s'opposer." }] },
    { titre: "Pourquoi s'organiser ?", blocs: [
      { p: "Une ==action collective organisée== est **plus efficace** que l'action individuelle :" },
      { li: [
        "==Des moyens additionnés== : savoir-faire, temps, parfois de l'argent.",
        "==Un travail partagé== : on va plus vite.",
        "==Spécialisation== : chacun fait ce qu'il sait faire le mieux."] }] },
    { titre: "De l'action collective à l'organisation", blocs: [
      { p: "Pour durer dans le temps (==pérennité==), le groupe devient une **organisation**." },
      { box: 'Cadre juridique', t: "Une **existence reconnue par la loi**, avec des droits et des devoirs : on écrit les ==statuts==, puis on fait l'==immatriculation==." },
      { box: 'Structure', t: "Partager le travail et **accorder les actions** de chacun. Souvent hiérarchisée, elle se dessine sous forme d'==organigramme==." }] },
    { titre: 'Les 5 ressources', blocs: [
      { p: "Les ==ressources==, c'est tout ce que l'organisation peut utiliser pour atteindre ses objectifs. Elles sont **limitées**." },
      { grid: [
        { t: 'Humaines', c: '#e8467f', d: 'salariés, bénévoles, dirigeants' },
        { t: 'Financières', c: '#e09f00', d: 'apports, emprunts, subventions' },
        { t: 'Matérielles', c: '#3b82f6', d: 'locaux, ordinateurs, véhicules' },
        { t: 'Immatérielles', c: '#8b5cf6', d: 'marque, site internet' },
        { t: 'Technologiques', c: '#0aa3b8', d: "brevet, logiciel (font partie de l'immatériel)" }] }] },
    { titre: 'À retenir', blocs: [
      { li: [
        "**Action collective** : plusieurs individus, un ==objectif commun==.",
        "Organisée, elle est ==plus efficace== : moyens additionnés, travail partagé, spécialisation.",
        "Pour durer : un ==cadre juridique== et une ==structure==.",
        "Elle mobilise des ==ressources limitées== : humaines, financières, matérielles, immatérielles."] }] }
  ],
  carte: {
    centre: ["L'organisation de", "l'action collective"],
    branches: [
      { t: 'Individuel / collectif', c: '#e8467f', f: ['Individuelle : par soi-même', 'Collective : à plusieurs', 'Concilier les intérêts', 'Organisée = plus efficace'] },
      { t: 'Ressources', c: '#f08a24', f: ['Humaines', 'Financières', 'Matérielles', 'Immatérielles', 'dont technologiques'] },
      { t: 'Cadre juridique', c: '#3b82f6', f: ['Pérennité', 'Statuts (obligatoires)', 'INPI · RCS', 'Obligations ⇄ protection'] },
      { t: 'Formes juridiques', c: '#8b5cf6', f: ['Entreprises : SARL, SAS, SA', 'Publiques : communes, établissements publics', 'Société civile : associations'] },
      { t: 'Structure', c: '#1fae6a', f: ['Partager le travail', 'Accorder les actions', 'Organigramme', 'Qui décide ? Qui fait quoi ?'] }
    ]
  },
  flash: [
    { id: 'f1', r: 'Définition', q: 'Action individuelle', a: "Une personne agit par elle-même, pour son propre but et ses propres intérêts." },
    { id: 'f2', r: 'Vocabulaire', q: 'Action collective', a: "Plusieurs personnes unissent leurs efforts pour un même but : ensemble, elles servent mieux leurs intérêts personnels et ceux du groupe." },
    { id: 'f3', r: 'Définition', q: 'Action collective organisée', a: "Un groupe qui partage un objectif et se répartit les rôles pour l'atteindre." },
    { id: 'f4', r: 'Vocabulaire', q: 'Objectif', a: "But précis que l'on veut atteindre." },
    { id: 'f5', r: 'Vocabulaire', q: 'Intérêts individuels', a: "Ce qu'une personne espère obtenir pour elle-même, selon ses besoins et ses motivations." },
    { id: 'f6', r: 'Vocabulaire', q: 'Intérêts collectifs', a: "Ce que le groupe ou l'organisation, dans son ensemble, cherche à obtenir." },
    { id: 'f7', r: 'Question de cours', q: "Pourquoi l'action collective peut-elle être difficile ?", a: "Parce que l'intérêt de chacun et l'intérêt de tous peuvent s'opposer : le groupe doit les concilier." },
    { id: 'f8', r: 'Question de cours', q: "3 raisons pour lesquelles l'action collective organisée est plus efficace", a: "1. Les moyens s'additionnent (savoir-faire, temps, argent). 2. Le travail est partagé : on va plus vite. 3. Chacun se spécialise." },
    { id: 'f9', r: 'Vocabulaire', q: 'Organisation', a: "Groupe qui coopère de façon structurée et utilise des ressources pour atteindre des buts communs, dans le respect d'un cadre juridique." },
    { id: 'f10', r: 'Question de cours', q: "Pourquoi passe-t-on de l'action collective à l'organisation ?", a: "Pour que le projet dure dans le temps : c'est la recherche de pérennité." },
    { id: 'f11', r: 'Vocabulaire', q: 'Cadre juridique', a: "Règles de droit qui encadrent la vie d'une organisation, de sa création à sa disparition (droits, devoirs, direction, décisions)." },
    { id: 'f12', r: 'Définition', q: 'Statuts', a: "Document obligatoire, écrit par les fondateurs avant la création, qui pose les règles de fonctionnement de l'organisation." },
    { id: 'f13', r: 'Question de cours', q: 'Formalités à réaliser lors de la création', a: "Immatriculation par le guichet unique de l'INPI ; pour une entreprise, inscription au registre du commerce et des sociétés (RCS)." },
    { id: 'f14', r: 'Question de cours', q: "Obligations d'une organisation tout au long de sa vie", a: "Respecter des règles comptables, fiscales et sociales, sous peine de sanctions." },
    { id: 'f15', r: 'Question de cours', q: 'Ce que le cadre juridique apporte en contrepartie', a: "La protection du droit (concurrence déloyale, inventions et créations), la confiance des partenaires et un fonctionnement stable." },
    { id: 'f16', r: 'Question de cours', q: 'Les 3 familles de formes juridiques', a: "Entreprises (SARL, SAS, SA) ; organisations publiques (communes, établissements publics) ; organisations de la société civile (associations, syndicats)." },
    { id: 'f17', r: 'Définition', q: "Structure de l'organisation", a: "La manière dont l'organisation partage le travail entre ses membres et accorde leurs actions. Elle est souvent hiérarchisée." },
    { id: 'f18', r: 'Définition', q: 'Organigramme', a: "Schéma qui représente la structure de l'organisation." },
    { id: 'f19', r: 'Question de cours', q: 'Ce que permet une bonne structuration (3 points)', a: "1. Préciser qui décide et qui a autorité. 2. Attribuer tâches et responsabilités. 3. Faire circuler l'information." },
    { id: 'f20', r: 'Vocabulaire', q: 'Ressources', a: "Tous les moyens humains, financiers, matériels, immatériels et technologiques qu'une organisation utilise pour fonctionner, atteindre ses objectifs et durer. Ils sont limités." },
    { id: 'f21', r: 'Ressource', q: 'Ressources humaines', a: "Les personnes qui font vivre l'organisation. Ex. : salariés, bénévoles." },
    { id: 'f22', r: 'Ressource', q: 'Ressources financières', a: "L'argent pour payer les dépenses courantes et financer les projets. Ex. : apports, emprunts." },
    { id: 'f23', r: 'Ressource', q: 'Ressources matérielles', a: "Les biens physiques, que l'on peut toucher. Ex. : locaux, ordinateurs, véhicules." },
    { id: 'f24', r: 'Ressource', q: 'Ressources immatérielles', a: "Ce qui a de la valeur sans pouvoir se toucher. Ex. : marque, site internet. On y range les ressources technologiques." },
    { id: 'f25', r: 'Ressource', q: 'Ressources technologiques', a: "Savoir-faire et outils techniques qui donnent une longueur d'avance. Ex. : brevet, logiciel." }
  ],
  qcm: [
    { q: "L'action individuelle correspond à…", c: "une action menée seul, pour ses propres objectifs", d: ["une action menée à plusieurs dans un but commun clairement défini", "une action imposée par une organisation à chacun de ses salariés", "une action menée par l'État"], e: "La personne agit par elle-même, pour son propre but." },
    { q: "Qu'est-ce qui distingue l'action collective de l'action individuelle ?", c: "Plusieurs individus agissent dans un but commun", d: ["Un seul individu agit, mais avec beaucoup plus de ressources financières", "Elle est toujours réalisée par une entreprise inscrite au RCS", "Elle ne poursuit aucun objectif précis"], e: "Agir collectivement, c'est unir ses efforts à ceux d'autres personnes pour un but partagé." },
    { q: "Pourquoi une action collective n'est-elle pas toujours facile à mener ?", c: "Les intérêts individuels et collectifs peuvent être contradictoires", d: ["Elle est interdite sans cadre juridique ni statuts", "Les individus doivent obligatoirement avoir les mêmes compétences pour pouvoir agir ensemble", "Elle mobilise moins de moyens qu'une action individuelle"], e: "Le groupe doit concilier l'intérêt de chacun et l'intérêt de tous." },
    { q: "Lequel de ces éléments N'EST PAS un avantage de l'action collective organisée ?", c: "Chacun garde toutes les tâches pour lui", d: ["Le travail est partagé entre les membres, ce qui fait gagner du temps", "Chacun se concentre sur ce qu'il fait le mieux", "Les moyens de chacun (savoir-faire, temps, argent) s'additionnent"], e: "Les trois avantages : des moyens additionnés, un travail partagé, la spécialisation." },
    { q: "Le passage de l'action collective à l'organisation répond surtout au besoin de…", c: "s'inscrire dans la durée (pérennité)", d: ["réduire le nombre de membres du groupe", "faire disparaître les intérêts individuels de chacun des membres", "travailler sans aucune règle de fonctionnement commune"], e: "Le groupe devient une organisation pour que son projet dure : c'est la pérennité." },
    { q: "Les statuts sont…", c: "un document obligatoire qui pose les règles de fonctionnement", d: ["un document facultatif, rédigé après plusieurs années d'activité de l'entreprise", "la liste des salariés et de leurs postes", "le logo et la marque de l'organisation"], e: "Les statuts sont obligatoires : ils disent comment l'organisation fonctionne." },
    { q: "À quel moment faut-il rédiger les statuts ?", c: "Avant de constituer l'organisation", d: ["Une fois que l'organisation a réalisé ses premiers bénéfices", "Uniquement en cas de litige avec un client", "Au moment de la dissolution de l'organisation par ses membres"], e: "Les fondateurs écrivent les statuts avant la création de l'organisation." },
    { q: "Pour une entreprise, le sigle RCS signifie…", c: "registre du commerce et des sociétés", d: ["registre des contrats salariaux", "recensement des comptes de la société auprès des impôts", "répertoire des créations sociales"], e: "S'inscrire au registre du commerce et des sociétés fait partie des formalités de création d'une entreprise." },
    { q: "Par quel service passe l'immatriculation d'une organisation lors de sa création ?", c: "Le guichet unique de l'INPI", d: ["Le conseil municipal de la commune où se trouve le siège", "Le tribunal, devant un juge", "Un expert-comptable choisi par les associés"], e: "Les formalités de création passent par le guichet unique, géré par l'INPI." },
    { q: "Tout au long de sa vie, une organisation a des obligations…", c: "comptables, fiscales et sociales", d: ["uniquement commerciales", "morales et religieuses", "facultatives, sauf pour les associations de plus de cinquante membres"], e: "Elle respecte des règles comptables, fiscales et sociales, sous peine de sanctions." },
    { q: "Lequel N'EST PAS une contrepartie apportée par le cadre juridique ?", c: "Ne plus payer d'impôts", d: ["La protection du droit face à la concurrence déloyale", "La confiance de ses clients et partenaires", "Un fonctionnement stable grâce à des règles claires"], e: "Le cadre juridique apporte protection, confiance et stabilité, mais il impose aussi de payer ses impôts." },
    { q: "La SARL, la SAS et la SA sont des formes juridiques…", c: "d'entreprises", d: ["d'organisations publiques comme les communes", "d'organisations de la société civile", "de syndicats"], e: "SARL, SAS et SA sont des formes juridiques d'entreprises." },
    { q: "Une association et un syndicat sont des…", c: "organisations de la société civile", d: ["entreprises privées qui cherchent à faire du profit", "établissements publics administratifs (EPA)", "sociétés anonymes cotées en Bourse"], e: "Associations et syndicats font partie des organisations de la société civile." },
    { q: "Une commune est…", c: "une organisation publique", d: ["une entreprise de type SAS", "une organisation de la société civile", "une association de quartier"], e: "Les communes et les établissements publics sont des organisations publiques." },
    { q: "La structure de l'organisation désigne…", c: "la façon de partager le travail et d'accorder les actions", d: ["le bâtiment dans lequel travaillent tous les membres de l'organisation", "le montant du capital apporté par les associés", "la liste des clients"], e: "La structure organise le partage du travail et fait en sorte que les actions s'accordent." },
    { q: "Quel document permet de visualiser la structure d'une organisation ?", c: "un organigramme", d: ["un bilan comptable", "le registre du commerce et des sociétés", "un tableau des ressources financières"], e: "L'organigramme est le schéma de la structure." },
    { q: "Que permet une bonne structuration ?", c: "Préciser qui décide et qui a autorité sur qui", d: ["Empêcher les informations de circuler pour éviter toute fuite vers l'extérieur", "Laisser chacun décider seul, sans chaîne d'autorité", "Confier toutes les responsabilités à une seule personne"], e: "Qui décide, qui fait quoi, et comment circule l'information." },
    { q: "À quoi sert-il de savoir clairement qui a autorité sur qui ?", c: "À éviter les ordres contradictoires", d: ["À supprimer toute prise de décision", "À permettre à chaque membre de donner des ordres à tous les autres", "À augmenter les ressources financières"], e: "Quand chacun sait qui décide, les consignes ne se contredisent pas." },
    { q: "Les ressources d'une organisation sont…", c: "limitées et différentes selon l'organisation", d: ["illimitées pour toutes les organisations publiques", "identiques dans toutes les organisations, quelle que soit leur taille ou leur activité", "uniquement financières"], e: "Un club de quartier n'a pas les moyens d'un grand groupe : les ressources sont limitées et varient." },
    { q: "Des locaux, des ordinateurs et des véhicules sont des ressources…", c: "matérielles", d: ["immatérielles", "technologiques", "humaines"], e: "Ce sont des biens physiques, que l'on peut toucher : ressources matérielles." },
    { q: "Une marque ou un site internet sont des ressources…", c: "immatérielles", d: ["matérielles", "financières", "humaines et technologiques"], e: "On ne peut pas les toucher : ressources immatérielles." },
    { q: "Un brevet ou un logiciel sont des ressources…", c: "technologiques", d: ["matérielles", "humaines", "financières et matérielles"], e: "Ce sont des savoir-faire et outils techniques qui donnent une longueur d'avance : ressources technologiques." },
    { q: "Les salariés et les bénévoles d'une association sont des ressources…", c: "humaines", d: ["matérielles", "immatérielles", "financières"], e: "Les personnes qui font vivre l'organisation sont ses ressources humaines." },
    { q: "Les ressources financières correspondent…", c: "à l'argent pour payer les dépenses et financer les projets", d: ["aux biens physiques de l'organisation, comme ses locaux et ses véhicules", "aux brevets et aux logiciels", "aux personnes qui travaillent dans l'organisation"], e: "Ce sont les moyens en argent de l'organisation." },
    { q: "Quelle affirmation sur les ressources technologiques est exacte ?", c: "Elles font partie des ressources immatérielles", d: ["Elles font partie des ressources matérielles, car on peut toujours les toucher", "Elles concernent uniquement les ordinateurs", "Elles sont la même chose que les ressources humaines"], e: "On range les ressources technologiques parmi les ressources immatérielles." },
    { q: "Le cadre juridique encadre…", c: "toute la vie de l'organisation", d: ["uniquement sa création", "seulement les relations de l'organisation avec ses clients et ses fournisseurs", "le choix du logo"], e: "De sa création à sa disparition, en passant par son fonctionnement." },
    { q: "Un objectif, c'est…", c: "un but précis que l'on veut atteindre", d: ["une règle obligatoire inscrite dans les statuts de l'entreprise", "une ressource immatérielle", "un document comptable"], e: "L'objectif, c'est le but visé." },
    { q: "Les intérêts collectifs sont…", c: "ce que le groupe cherche à obtenir", d: ["ce qu'une personne espère obtenir pour elle-même, selon ses besoins", "les impôts payés par l'organisation", "les dettes de l'organisation"], e: "Collectif = le groupe ou l'organisation dans son ensemble." },
    { q: "Les intérêts individuels sont…", c: "ce qu'une personne espère obtenir pour elle-même", d: ["ce que l'ensemble des membres du groupe ou de l'organisation cherche à obtenir", "les règles fixées dans les statuts", "les ressources humaines"], e: "Individuel = une seule personne, selon ses besoins et ses motivations." },
    { q: "Après l'appel de Coluche en 1985, les bénévoles des Restos du Cœur créent une association. Ils passent…", c: "d'une action collective à une organisation", d: ["d'une organisation à une action individuelle", "d'une action collective organisée à une simple action individuelle sans règles", "d'une association à un syndicat"], e: "En créant une association, avec ses statuts, le groupe a une existence légale : il devient une organisation." },
    { q: "En août 2018, Greta Thunberg manifeste seule devant le Parlement suédois. Il s'agit…", c: "d'une action individuelle", d: ["d'une action collective organisée", "d'une organisation de la société civile", "d'une action collective"], e: "Au départ, elle agit par elle-même, pour son propre but ; l'action devient collective quand d'autres jeunes la rejoignent." },
    { q: "Une organisation est…", c: "un groupe structuré qui utilise des ressources pour des buts communs", d: ["une personne seule qui poursuit ses propres intérêts, sans aucune règle ni aucun cadre juridique", "un simple regroupement d'amis sans objectif", "un bâtiment"], e: "Plusieurs personnes, une structure, des ressources, des buts communs et un cadre juridique." }
  ],
  vf: [
    { s: "Dans une action individuelle, la personne agit par elle-même.", v: true, e: "Elle vise son propre but et ses propres intérêts." },
    { s: "Dans une action collective, les intérêts individuels et collectifs sont toujours identiques.", v: false, e: "Ils peuvent s'opposer : le groupe doit les concilier." },
    { s: "L'action collective organisée permet de répartir les tâches et de gagner du temps.", v: true, e: "C'est l'un des trois avantages, avec les moyens additionnés et la spécialisation." },
    { s: "L'action collective mobilise moins de moyens que l'action individuelle.", v: false, e: "Les savoir-faire, le temps et parfois l'argent de chacun s'additionnent." },
    { s: "Le passage de l'action collective à l'organisation répond à un besoin de pérennité.", v: true, e: "Devenir une organisation permet au projet de durer." },
    { s: "Les statuts sont un document facultatif.", v: false, e: "Ils sont obligatoires." },
    { s: "Les statuts doivent être rédigés avant de constituer l'organisation.", v: true, e: "Les fondateurs les écrivent avant la création." },
    { s: "L'inscription au RCS concerne les entreprises.", v: true, e: "Le registre du commerce et des sociétés recense les entreprises." },
    { s: "Une fois créée, l'organisation n'a plus aucune obligation.", v: false, e: "Elle doit respecter des règles comptables, fiscales et sociales toute sa vie." },
    { s: "Des sanctions sont prévues si l'organisation ne respecte pas ses obligations.", v: true, e: "Une organisation qui ne respecte pas ses obligations peut être sanctionnée." },
    { s: "Le cadre juridique aide l'organisation à inspirer confiance.", v: true, e: "Il apporte aussi la protection du droit et un fonctionnement stable." },
    { s: "Une SAS est une organisation de la société civile.", v: false, e: "La SAS est une forme juridique d'entreprise." },
    { s: "Un syndicat est une organisation de la société civile.", v: true, e: "Comme les associations." },
    { s: "Un établissement public administratif (EPA) est une entreprise privée.", v: false, e: "C'est une organisation publique." },
    { s: "La structure d'une organisation est souvent hiérarchisée.", v: true, e: "Elle comporte le plus souvent plusieurs niveaux hiérarchiques." },
    { s: "La structure est définie uniquement par le management.", v: false, e: "Chaque membre la façonne aussi par sa façon de travailler." },
    { s: "L'organigramme représente visuellement la structure de l'organisation.", v: true, e: "C'est le schéma de la structure." },
    { s: "Une bonne structure aide l'information à circuler.", v: true, e: "Pour diriger, motiver et échanger avec les membres." },
    { s: "Les ressources d'une organisation sont illimitées.", v: false, e: "Elles sont limitées et varient d'une organisation à l'autre." },
    { s: "Les ressources matérielles sont des biens que l'on peut toucher.", v: true, e: "Locaux, ordinateurs, véhicules…" },
    { s: "Une marque est une ressource matérielle.", v: false, e: "On ne peut pas la toucher : c'est une ressource immatérielle." },
    { s: "Les ressources technologiques font partie des ressources immatérielles.", v: true, e: "Brevets et logiciels sont rangés parmi les ressources immatérielles." },
    { s: "Le cadre juridique ne concerne que la création de l'organisation.", v: false, e: "Il encadre toute sa vie, de sa création à sa disparition." },
    { s: "Les bénévoles d'une association font partie de ses ressources humaines.", v: true, e: "Salariés ou bénévoles, ce sont les personnes qui font vivre l'organisation." }
  ]
});
