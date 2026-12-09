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
  intro: "Quand plusieurs personnes ont un objectif en commun, elles peuvent se regrouper pour l'atteindre. Agir à plusieurs demande de s'organiser collectivement, ce qui passe souvent par la création d'une organisation, plus efficace. Cette organisation a besoin d'un cadre juridique et de ressources.",
  essentiel: [
    "L'action individuelle est menée seul, pour ses propres objectifs ; l'action collective réunit plusieurs individus autour d'un but commun.",
    "Dans une action collective, il faut aligner intérêts individuels et collectifs, qui peuvent être contradictoires.",
    "Organisée, l'action collective est plus efficace : plus de moyens, tâches réparties, spécialisation.",
    "Pour durer (pérennité), l'action collective devient une organisation : cadre juridique (statuts, immatriculation, obligations) et structure (organigramme).",
    "L'organisation mobilise des ressources limitées : humaines, financières, matérielles, immatérielles (dont technologiques)."
  ],
  sections: [
    { n: 'I', t: 'Distinguer action individuelle et action collective', parts: [
      { t: "A. Quand l'action individuelle devient collective", html:
        "<p>L'<mark>action individuelle</mark> est réalisée par un individu <b>de manière autonome</b> : il poursuit seul son propre objectif et ses intérêts.</p><p>L'<mark>action collective</mark> s'y oppose : <b>plusieurs individus</b> agissent ensemble <b>dans un but commun</b>. Il faut <b>aligner les intérêts collectifs et individuels</b> de chacun pour atteindre le but fixé. Ce n'est pas toujours facile, car ces intérêts peuvent être <b>contradictoires</b>.</p>" },
      { t: "B. L'action collective est plus efficace si elle est organisée", html:
        "<p>Des individus regroupés autour d'un objectif commun doivent s'organiser : on parle d'<mark>action collective organisée</mark>. Elle est plus efficace que l'action individuelle :</p><ul><li><b>Plus de moyens</b> : chacun apporte ses compétences, sa force de travail, parfois ses ressources financières.</li><li><b>Répartition des tâches</b> entre les individus : gain de temps.</li><li><b>Spécialisation</b> de chacun dans les activités où il est le plus à l'aise.</li></ul>" }
    ]},
    { n: 'II', t: "Le passage de l'action collective à l'organisation", parts: [
      { t: 'A. Le cadre juridique', html:
        "<p>Le passage à l'organisation vient du besoin de s'inscrire <b>dans la durée</b> : c'est une logique de <mark>pérennité</mark>.</p><p>Le <mark>cadre juridique</mark> permet la <b>reconnaissance légale</b> de l'organisation, lui donne des <b>droits et obligations</b> propres et des <b>règles de fonctionnement</b>.</p><ul><li><b>Avant</b> la création : rédiger les <mark>statuts</mark>, acte juridique <b>obligatoire</b> qui fixe les règles de fonctionnement.</li><li><b>À la création</b> : formalités comme l'<b>immatriculation au guichet unique de l'INPI</b> ou l'inscription au <b>registre du commerce et des sociétés (RCS)</b> pour les entreprises.</li><li><b>Pendant toute sa vie</b> : obligations <b>comptables, fiscales, sociales</b>… avec des <b>sanctions</b> en cas de manquement.</li><li><b>En contrepartie</b> : <b>protection juridique</b> (contre les pratiques commerciales déloyales, sécurisation de la propriété intellectuelle…), <b>crédibilité</b> sur son marché, <b>stabilité opérationnelle</b>.</li></ul><p>Les <mark>formes juridiques</mark> varient selon le type d'organisation : <b>entreprises</b> (SARL, SAS, SA…), <b>organisations publiques</b> (EPA, communes…), <b>organisations de la société civile</b> (associations, syndicats…).</p>" },
      { t: "B. La structure et l'organisation du travail", html:
        "<p>La <mark>structure</mark> désigne l'ensemble des moyens mis en œuvre pour <b>répartir les tâches</b> entre les membres et <b>coordonner</b> les actions de chacun. Souvent <b>hiérarchisée</b>, elle est définie par le management, mais aussi par les actions individuelles de chaque membre.</p><p>Elle est représentée visuellement par un <mark>organigramme</mark>.</p><p>Une organisation structurée optimise l'efficacité de l'action collective :</p><ul><li>Définir les <b>règles de prise de décision</b> et la <b>distribution du pouvoir</b> : des chaînes d'autorité claires évitent les contradictions.</li><li><b>Répartir les tâches</b> et les <b>responsabilités</b>.</li><li>Faciliter la <b>circulation des informations</b> pour diriger, motiver et communiquer.</li></ul>" }
    ]},
    { n: 'III', t: "Les ressources nécessaires à l'organisation", parts: [
      { t: '', html:
        "<p>Les <mark>ressources</mark> sont les moyens dont dispose l'organisation pour atteindre ses objectifs. Elles sont <b>limitées</b> et <b>différentes</b> selon le type d'organisation.</p>" }
    ]}
  ],
  ressources: [
    { n: 'Humaines', c: '#e8467f', d: "Les individus qui composent l'organisation ou participent à son activité pour réaliser ses objectifs.", ex: 'salariés, bénévoles, dirigeants' },
    { n: 'Financières', c: '#d4a400', d: "Les moyens mobilisés pour financer son fonctionnement ou ses investissements.", ex: 'apports, emprunts, subventions' },
    { n: 'Matérielles', c: '#3b82f6', d: "Biens tangibles que possède l'organisation.", ex: 'locaux, ordinateurs, véhicules' },
    { n: 'Immatérielles', c: '#8b5cf6', d: "Ressources sans existence physique. Elles incluent les ressources technologiques.", ex: 'marque, site internet' },
    { n: 'Technologiques', c: '#0bb3c9', d: "Éléments issus des technologies qui permettent à l'organisation de se distinguer des autres.", ex: 'brevet, logiciel' }
  ],
  vocab: [
    { m: 'Action collective', d: "Démarche mise en œuvre par plusieurs individus qui poursuivent un objectif commun. Ils défendent ainsi leurs intérêts individuels et collectifs plus efficacement que s'ils étaient seuls." },
    { m: 'Cadre juridique', d: "Ensemble des lois, régulations et normes qui gouvernent la création, le fonctionnement et la dissolution d'une organisation. Il établit les droits et obligations des membres, les structures de gouvernance et les mécanismes de décision et de régulation." },
    { m: 'Intérêts individuels', d: "Bénéfices ou avantages recherchés par une personne en fonction de ses propres besoins et motivations." },
    { m: 'Intérêts collectifs', d: "Bénéfices ou avantages souhaités par l'ensemble du groupe ou de l'organisation." },
    { m: 'Objectif', d: "Résultat que l'on cherche à atteindre." },
    { m: 'Organisation', d: "Entité constituée de plusieurs individus travaillant ensemble selon une structure prédéfinie et évolutive, en mobilisant des ressources pour atteindre des objectifs communs. Elle s'inscrit dans un cadre juridique." },
    { m: 'Ressources', d: "Ensemble des moyens humains, financiers, matériels, immatériels et technologiques mobilisés par une organisation pour fonctionner, atteindre ses objectifs et garantir sa pérennité." }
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
        { t: 'Individuelle', d: "Menée **seul**, de manière ==autonome==, pour ses propres objectifs et intérêts." },
        { t: 'Collective', d: "**Plusieurs individus** agissent ensemble dans un ==but commun==." }] },
      { box: 'Attention', t: "Il faut ==aligner les intérêts individuels et collectifs== : ils peuvent être contradictoires." }] },
    { titre: "Pourquoi s'organiser ?", blocs: [
      { p: "Une ==action collective organisée== est **plus efficace** que l'action individuelle :" },
      { li: [
        "==Plus de moyens== : chacun apporte ses compétences, sa force de travail, parfois de l'argent.",
        "==Répartition des tâches== : on gagne du temps.",
        "==Spécialisation== : chacun fait ce qu'il sait faire le mieux."] }] },
    { titre: "De l'action collective à l'organisation", blocs: [
      { p: "Pour durer dans le temps (==pérennité==), le groupe devient une **organisation**." },
      { box: 'Cadre juridique', t: "**Reconnaissance légale**, droits et obligations, règles de fonctionnement : rédiger les ==statuts==, puis ==immatriculation==." },
      { box: 'Structure', t: "Répartir les tâches et **coordonner** les actions. Elle est souvent hiérarchisée et se représente par un ==organigramme==." }] },
    { titre: 'Les 5 ressources', blocs: [
      { p: "Les ==ressources== sont les moyens pour atteindre les objectifs. Elles sont **limitées**." },
      { grid: [
        { t: 'Humaines', c: '#e8467f', d: 'salariés, bénévoles, dirigeants' },
        { t: 'Financières', c: '#c99400', d: 'apports, emprunts, subventions' },
        { t: 'Matérielles', c: '#3b82f6', d: 'locaux, ordinateurs, véhicules' },
        { t: 'Immatérielles', c: '#8b5cf6', d: 'marque, site internet' },
        { t: 'Technologiques', c: '#0aa3b8', d: "brevet, logiciel (font partie de l'immatériel)" }] }] },
    { titre: 'À retenir', blocs: [
      { li: [
        "**Action collective** : plusieurs individus, un ==objectif commun==.",
        "Organisée, elle est ==plus efficace== : moyens, tâches réparties, spécialisation.",
        "Pour durer : un ==cadre juridique== et une ==structure==.",
        "Elle mobilise des ==ressources limitées== : humaines, financières, matérielles, immatérielles."] }] }
  ],
  carte: {
    centre: ["L'organisation de", "l'action collective"],
    branches: [
      { t: 'Individuel / collectif', c: '#e8467f', f: ['Individuelle : seul, ses intérêts', 'Collective : à plusieurs', 'Aligner les intérêts', 'Organisée = plus efficace'] },
      { t: 'Ressources', c: '#f08a24', f: ['Humaines', 'Financières', 'Matérielles', 'Immatérielles', 'dont technologiques'] },
      { t: 'Cadre juridique', c: '#3b82f6', f: ['Pérennité', 'Statuts (obligatoires)', 'INPI · RCS', 'Obligations ⇄ protection'] },
      { t: 'Formes juridiques', c: '#8b5cf6', f: ['Entreprises : SARL, SAS, SA', 'Publiques : EPA, communes', 'Société civile : associations'] },
      { t: 'Structure', c: '#1fae6a', f: ['Répartir les tâches', 'Coordonner les actions', 'Organigramme', 'Pouvoir, décisions, infos'] }
    ]
  },
  flash: [
    { id: 'f1', r: 'Définition', q: 'Action individuelle', a: "Action réalisée par un individu de manière autonome : il poursuit seul son propre objectif et ses intérêts." },
    { id: 'f2', r: 'Vocabulaire', q: 'Action collective', a: "Démarche de plusieurs individus qui poursuivent un objectif commun, pour défendre leurs intérêts individuels et collectifs plus efficacement que seuls." },
    { id: 'f3', r: 'Définition', q: 'Action collective organisée', a: "Des individus regroupés autour d'un objectif commun qui s'organisent pour l'atteindre." },
    { id: 'f4', r: 'Vocabulaire', q: 'Objectif', a: "Résultat que l'on cherche à atteindre." },
    { id: 'f5', r: 'Vocabulaire', q: 'Intérêts individuels', a: "Bénéfices ou avantages recherchés par une personne selon ses propres besoins et motivations." },
    { id: 'f6', r: 'Vocabulaire', q: 'Intérêts collectifs', a: "Bénéfices ou avantages souhaités par l'ensemble du groupe ou de l'organisation." },
    { id: 'f7', r: 'Question de cours', q: "Pourquoi l'action collective peut-elle être difficile ?", a: "Parce que les intérêts individuels et collectifs peuvent être contradictoires : il faut les aligner." },
    { id: 'f8', r: 'Question de cours', q: "3 raisons pour lesquelles l'action collective organisée est plus efficace", a: "1. Plus de moyens mobilisés (compétences, travail, argent). 2. Tâches réparties : gain de temps. 3. Spécialisation de chacun." },
    { id: 'f9', r: 'Vocabulaire', q: 'Organisation', a: "Plusieurs individus qui travaillent ensemble selon une structure prédéfinie et évolutive, en mobilisant des ressources pour des objectifs communs, dans un cadre juridique." },
    { id: 'f10', r: 'Question de cours', q: "Pourquoi passe-t-on de l'action collective à l'organisation ?", a: "Pour s'inscrire dans la durée : c'est une logique de pérennité." },
    { id: 'f11', r: 'Vocabulaire', q: 'Cadre juridique', a: "Lois, régulations et normes qui gouvernent la création, le fonctionnement et la dissolution d'une organisation (droits, obligations, gouvernance, décisions)." },
    { id: 'f12', r: 'Définition', q: 'Statuts', a: "Acte juridique obligatoire, rédigé avant de constituer l'organisation, qui fixe ses règles de fonctionnement." },
    { id: 'f13', r: 'Question de cours', q: 'Formalités à réaliser lors de la création', a: "Immatriculation au guichet unique de l'INPI ; inscription au registre du commerce et des sociétés (RCS) pour les entreprises." },
    { id: 'f14', r: 'Question de cours', q: "Obligations d'une organisation tout au long de sa vie", a: "Obligations comptables, fiscales, sociales… Des sanctions sont prévues en cas de manquement." },
    { id: 'f15', r: 'Question de cours', q: 'Ce que le cadre juridique apporte en contrepartie', a: "Protection juridique (pratiques déloyales, propriété intellectuelle), crédibilité sur son marché, stabilité opérationnelle." },
    { id: 'f16', r: 'Question de cours', q: 'Les 3 familles de formes juridiques', a: "Entreprises (SARL, SAS, SA) ; organisations publiques (EPA, communes) ; organisations de la société civile (associations, syndicats)." },
    { id: 'f17', r: 'Définition', q: "Structure de l'organisation", a: "Ensemble des moyens mis en œuvre pour répartir les tâches entre les membres et coordonner les actions de chacun. Souvent hiérarchisée." },
    { id: 'f18', r: 'Définition', q: 'Organigramme', a: "Représentation visuelle de la structure de l'organisation." },
    { id: 'f19', r: 'Question de cours', q: 'Les 3 éléments de la démarche de structuration', a: "1. Règles de prise de décision et distribution du pouvoir. 2. Répartition des tâches et responsabilités. 3. Circulation des informations." },
    { id: 'f20', r: 'Vocabulaire', q: 'Ressources', a: "Moyens humains, financiers, matériels, immatériels et technologiques mobilisés pour fonctionner, atteindre ses objectifs et garantir sa pérennité. Elles sont limitées." },
    { id: 'f21', r: 'Ressource', q: 'Ressources humaines', a: "Les individus qui composent l'organisation ou participent à son activité. Ex. : salariés, bénévoles." },
    { id: 'f22', r: 'Ressource', q: 'Ressources financières', a: "Moyens qui financent le fonctionnement ou les investissements de l'organisation." },
    { id: 'f23', r: 'Ressource', q: 'Ressources matérielles', a: "Biens tangibles possédés par l'organisation. Ex. : locaux, ordinateurs, véhicules." },
    { id: 'f24', r: 'Ressource', q: 'Ressources immatérielles', a: "Sans existence physique. Ex. : marque, site internet. Elles incluent les ressources technologiques." },
    { id: 'f25', r: 'Ressource', q: 'Ressources technologiques', a: "Éléments issus des technologies qui permettent de se distinguer des autres. Ex. : brevet, logiciel." }
  ],
  qcm: [
    { q: "L'action individuelle correspond à…", c: "une action menée seul, pour ses propres objectifs", d: ["une action menée à plusieurs dans un but commun clairement défini", "une action imposée par une organisation à chacun de ses salariés", "une action menée par l'État"], e: "L'individu agit de manière autonome et poursuit seul son objectif et ses intérêts." },
    { q: "Qu'est-ce qui distingue l'action collective de l'action individuelle ?", c: "Plusieurs individus agissent dans un but commun", d: ["Un seul individu agit, mais avec beaucoup plus de ressources financières", "Elle est toujours réalisée par une entreprise inscrite au RCS", "Elle ne poursuit aucun objectif précis"], e: "L'action collective nécessite plusieurs individus qui agissent ensemble dans un but commun." },
    { q: "Pourquoi une action collective n'est-elle pas toujours facile à mener ?", c: "Les intérêts individuels et collectifs peuvent être contradictoires", d: ["Elle est interdite sans cadre juridique ni statuts", "Les individus doivent obligatoirement avoir les mêmes compétences pour pouvoir agir ensemble", "Elle mobilise moins de moyens qu'une action individuelle"], e: "Il faut aligner les intérêts de chacun avec ceux du groupe, ce qui n'est pas toujours aisé." },
    { q: "Lequel de ces éléments N'EST PAS un avantage de l'action collective organisée ?", c: "Chacun garde toutes les tâches pour lui", d: ["Les tâches sont réparties entre les individus, ce qui fait gagner du temps", "Chacun se spécialise dans ce qu'il sait le mieux faire", "La quantité de moyens mobilisés (compétences, travail, argent) augmente"], e: "Les trois avantages du cours : plus de moyens, répartition des tâches, spécialisation." },
    { q: "Le passage de l'action collective à l'organisation répond surtout au besoin de…", c: "s'inscrire dans la durée (pérennité)", d: ["réduire le nombre de membres du groupe", "faire disparaître les intérêts individuels de chacun des membres", "travailler sans aucune règle de fonctionnement commune"], e: "On crée une organisation pour durer : c'est une logique de pérennité." },
    { q: "Les statuts sont…", c: "un acte juridique obligatoire qui fixe les règles de fonctionnement", d: ["un document facultatif, rédigé après plusieurs années d'activité de l'entreprise", "la liste des salariés et de leurs postes", "le logo et la marque de l'organisation"], e: "Les statuts organisent le fonctionnement de l'organisation ; ils sont obligatoires." },
    { q: "À quel moment faut-il rédiger les statuts ?", c: "Avant de constituer l'organisation", d: ["Une fois que l'organisation a réalisé ses premiers bénéfices", "Uniquement en cas de litige avec un client", "Au moment de la dissolution de l'organisation par ses membres"], e: "Les statuts sont rédigés avant de pouvoir constituer l'organisation." },
    { q: "Pour une entreprise, le sigle RCS signifie…", c: "registre du commerce et des sociétés", d: ["registre des contrats salariaux", "recensement des comptes de la société auprès des impôts", "répertoire des créations sociales"], e: "L'inscription au registre du commerce et des sociétés est une formalité de création des entreprises." },
    { q: "Où se fait l'immatriculation d'une organisation lors de sa création ?", c: "Au guichet unique de l'INPI", d: ["Auprès du conseil municipal de la commune où se trouve le siège", "Au tribunal, devant un juge", "Chez un expert-comptable choisi par les associés"], e: "L'immatriculation se fait au guichet unique de l'INPI." },
    { q: "Tout au long de sa vie, une organisation a des obligations…", c: "comptables, fiscales et sociales", d: ["uniquement commerciales", "morales et religieuses", "facultatives, sauf pour les associations de plus de cinquante membres"], e: "Obligations comptables, fiscales, sociales… avec des sanctions en cas de manquement." },
    { q: "Lequel N'EST PAS une contrepartie apportée par le cadre juridique ?", c: "Ne plus payer d'impôts", d: ["Une protection juridique contre les pratiques commerciales déloyales", "Une crédibilité sur son marché", "Une stabilité opérationnelle grâce à l'application des règles"], e: "Le cadre juridique apporte protection, crédibilité et stabilité, mais impose des obligations fiscales." },
    { q: "La SARL, la SAS et la SA sont des formes juridiques…", c: "d'entreprises", d: ["d'organisations publiques comme les communes", "d'organisations de la société civile", "de syndicats"], e: "SARL, SAS et SA sont des formes juridiques d'entreprises." },
    { q: "Une association et un syndicat sont des…", c: "organisations de la société civile", d: ["entreprises privées qui cherchent à faire du profit", "établissements publics administratifs (EPA)", "sociétés anonymes cotées en Bourse"], e: "Associations et syndicats font partie des organisations de la société civile." },
    { q: "Une commune est…", c: "une organisation publique", d: ["une entreprise de type SAS", "une organisation de la société civile", "une association de quartier"], e: "Les communes et les EPA sont des organisations publiques." },
    { q: "La structure de l'organisation désigne…", c: "les moyens pour répartir les tâches et coordonner les actions", d: ["le bâtiment dans lequel travaillent tous les membres de l'organisation", "le montant du capital apporté par les associés", "la liste des clients"], e: "La structure répartit les tâches entre les membres et coordonne les actions de chacun." },
    { q: "La structure d'une organisation est généralement représentée par…", c: "un organigramme", d: ["un bilan comptable", "le registre du commerce et des sociétés", "un tableau des ressources financières"], e: "L'organigramme est la représentation visuelle de la structure." },
    { q: "Lequel de ces éléments fait partie de la démarche de structuration ?", c: "Définir les règles de décision et la distribution du pouvoir", d: ["Empêcher les informations de circuler pour éviter toute fuite vers l'extérieur", "Laisser chacun décider seul, sans chaîne d'autorité", "Confier toutes les responsabilités à une seule personne"], e: "Décisions et pouvoir, répartition des tâches et responsabilités, circulation des informations." },
    { q: "À quoi servent des chaînes d'autorité claires ?", c: "À éviter les contradictions", d: ["À supprimer toute prise de décision", "À permettre à chaque membre de donner des ordres à tous les autres", "À augmenter les ressources financières"], e: "Des chaînes d'autorité claires permettent d'éviter les contradictions." },
    { q: "Les ressources d'une organisation sont…", c: "limitées et différentes selon l'organisation", d: ["illimitées pour toutes les organisations publiques", "identiques dans toutes les organisations, quelle que soit leur taille ou leur activité", "uniquement financières"], e: "Les ressources sont limitées et varient selon le type d'organisation." },
    { q: "Des locaux, des ordinateurs et des véhicules sont des ressources…", c: "matérielles", d: ["immatérielles", "technologiques", "humaines"], e: "Ce sont des biens tangibles : ressources matérielles." },
    { q: "Une marque ou un site internet sont des ressources…", c: "immatérielles", d: ["matérielles", "financières", "humaines et technologiques"], e: "Sans existence physique : ressources immatérielles." },
    { q: "Un brevet ou un logiciel sont des ressources…", c: "technologiques", d: ["matérielles", "humaines", "financières et matérielles"], e: "Issues des technologies, elles permettent de se distinguer : ressources technologiques." },
    { q: "Les salariés et les bénévoles d'une association sont des ressources…", c: "humaines", d: ["matérielles", "immatérielles", "financières"], e: "Les individus qui participent à l'activité sont des ressources humaines." },
    { q: "Les ressources financières correspondent…", c: "aux moyens qui financent le fonctionnement ou les investissements", d: ["aux biens tangibles possédés par l'organisation, comme les locaux et les véhicules", "aux brevets et aux logiciels", "aux personnes qui travaillent dans l'organisation"], e: "Elles financent le fonctionnement ou les investissements." },
    { q: "Quelle affirmation sur les ressources technologiques est exacte ?", c: "Elles font partie des ressources immatérielles", d: ["Elles font partie des ressources matérielles, car on peut toujours les toucher", "Elles concernent uniquement les ordinateurs", "Elles sont la même chose que les ressources humaines"], e: "Parmi les ressources immatérielles, on retrouve les ressources technologiques." },
    { q: "D'après le vocabulaire, le cadre juridique gouverne…", c: "la création, le fonctionnement et la dissolution", d: ["uniquement la création", "seulement les relations de l'organisation avec ses clients et ses fournisseurs", "le choix du logo"], e: "Il encadre toute la vie de l'organisation : création, fonctionnement, dissolution." },
    { q: "Un objectif, c'est…", c: "un résultat que l'on cherche à atteindre", d: ["une règle obligatoire inscrite dans les statuts de l'entreprise", "une ressource immatérielle", "un document comptable"], e: "Définition du vocabulaire : résultat que l'on cherche à atteindre." },
    { q: "Les intérêts collectifs sont…", c: "les avantages souhaités par l'ensemble du groupe", d: ["les avantages recherchés par une personne selon ses propres besoins et motivations", "les impôts payés par l'organisation", "les dettes de l'organisation"], e: "Collectif = l'ensemble du groupe ou de l'organisation." },
    { q: "Les intérêts individuels sont…", c: "les avantages recherchés par une personne selon ses besoins", d: ["les bénéfices souhaités par l'ensemble des membres du groupe ou de l'organisation", "les règles fixées dans les statuts", "les ressources humaines"], e: "Individuel = une personne, selon ses propres besoins et motivations." },
    { q: "Trois amis qui veulent lancer un food-truck rédigent des statuts et s'immatriculent. Ils passent…", c: "d'une action collective à une organisation", d: ["d'une organisation à une action individuelle", "d'une action collective organisée à une simple action individuelle sans règles", "d'une association à un syndicat"], e: "Statuts et immatriculation donnent un cadre juridique : le groupe devient une organisation." },
    { q: "Léa révise seule pour obtenir une mention au bac. Il s'agit…", c: "d'une action individuelle", d: ["d'une action collective organisée", "d'une organisation de la société civile", "d'une action collective"], e: "Elle agit seule pour son propre objectif." },
    { q: "D'après le vocabulaire, une organisation est…", c: "un groupe structuré qui mobilise des ressources pour des objectifs communs", d: ["une personne seule qui poursuit ses propres intérêts, sans aucune règle ni aucun cadre juridique", "un simple regroupement d'amis sans objectif", "un bâtiment"], e: "Plusieurs individus, une structure, des ressources, des objectifs communs, un cadre juridique." }
  ],
  vf: [
    { s: "L'action individuelle est réalisée par un individu de manière autonome.", v: true, e: "Il poursuit seul son propre objectif et ses intérêts." },
    { s: "Dans une action collective, les intérêts individuels et collectifs sont toujours identiques.", v: false, e: "Ils peuvent être contradictoires : il faut les aligner." },
    { s: "L'action collective organisée permet de répartir les tâches et de gagner du temps.", v: true, e: "C'est l'un des trois avantages, avec plus de moyens et la spécialisation." },
    { s: "L'action collective mobilise moins de moyens que l'action individuelle.", v: false, e: "Chacun apporte ses compétences, son travail, parfois de l'argent : la quantité de moyens augmente." },
    { s: "Le passage de l'action collective à l'organisation répond à un besoin de pérennité.", v: true, e: "L'organisation permet de s'inscrire dans la durée." },
    { s: "Les statuts sont un document facultatif.", v: false, e: "C'est un acte juridique obligatoire." },
    { s: "Les statuts doivent être rédigés avant de constituer l'organisation.", v: true, e: "On les rédige avant de pouvoir constituer l'organisation." },
    { s: "L'inscription au RCS concerne les entreprises.", v: true, e: "Registre du commerce et des sociétés, pour les entreprises." },
    { s: "Une fois créée, l'organisation n'a plus aucune obligation.", v: false, e: "Elle a des obligations comptables, fiscales, sociales… toute sa vie." },
    { s: "Des sanctions sont prévues si l'organisation ne respecte pas ses obligations.", v: true, e: "Le cours le précise : sanctions en cas de manquement." },
    { s: "Le cadre juridique apporte de la crédibilité à l'organisation sur son marché.", v: true, e: "Avec la protection juridique et la stabilité opérationnelle." },
    { s: "Une SAS est une organisation de la société civile.", v: false, e: "La SAS est une forme juridique d'entreprise." },
    { s: "Un syndicat est une organisation de la société civile.", v: true, e: "Comme les associations." },
    { s: "Un établissement public administratif (EPA) est une entreprise privée.", v: false, e: "C'est une organisation publique." },
    { s: "La structure d'une organisation est souvent hiérarchisée.", v: true, e: "Le cours la décrit comme souvent hiérarchisée." },
    { s: "La structure est définie uniquement par le management.", v: false, e: "Elle est aussi définie par les actions individuelles de chaque membre." },
    { s: "L'organigramme représente visuellement la structure de l'organisation.", v: true, e: "C'est sa représentation visuelle." },
    { s: "Faciliter la circulation des informations fait partie de la structuration.", v: true, e: "Pour diriger, motiver et communiquer avec les membres." },
    { s: "Les ressources d'une organisation sont illimitées.", v: false, e: "Elles sont limitées et différentes selon l'organisation." },
    { s: "Les ressources matérielles sont tangibles.", v: true, e: "Locaux, ordinateurs, véhicules…" },
    { s: "Une marque est une ressource matérielle.", v: false, e: "Elle n'a pas d'existence physique : ressource immatérielle." },
    { s: "Les ressources technologiques font partie des ressources immatérielles.", v: true, e: "Brevets, logiciels… sont classés parmi les ressources immatérielles." },
    { s: "Le cadre juridique ne concerne que la création de l'organisation.", v: false, e: "Il gouverne sa création, son fonctionnement et sa dissolution." },
    { s: "Les ressources humaines regroupent les individus qui participent à l'activité de l'organisation.", v: true, e: "Ils contribuent à la réalisation de ses objectifs." }
  ]
});
