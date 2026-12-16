/* Management 1re STMG · Thème 1 · Chapitre 3 : Le management des organisations
   QCM : la PREMIÈRE option (c) est la bonne réponse ; l'ordre est mélangé à l'affichage.
   Règle : la bonne réponse ne doit jamais être la plus longue (vérifié par tests/verifier-qcm.js). */
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  id: 't1c3',
  niv: '1re',
  mat: 'management',
  q: '1.3', // question du programme officiel (js/programmes.js)
  matiere: 'Management · 1re STMG',
  theme: 'Thème 1 : À la rencontre du management des organisations',
  court: 'Ch. 3 · Le management',
  titre: 'Le management des organisations',
  capacite: 'Repérer les décisions relevant du management stratégique et celles relevant du management opérationnel',
  notions: ['Définition du management', 'Management privé, management public', 'Fonctions du management', 'Management stratégique / management opérationnel', 'Décisions stratégiques / décisions opérationnelles', "Évaluation de l'efficacité du management"],
  intro: "Une entreprise, une mairie ou une association ne marche pas toute seule : quelqu'un doit choisir où aller, répartir le travail, motiver les équipes et vérifier les résultats. C'est le rôle du management. On apprend ici à distinguer les grandes décisions des dirigeants, qui engagent l'avenir, des décisions du quotidien, qui les mettent en pratique.",
  essentiel: [
    "Manager, c'est diriger une organisation, privée ou publique : faire travailler ensemble des personnes et des moyens, malgré de nombreuses contraintes, pour atteindre les objectifs fixés.",
    "Quatre fonctions (Peter Drucker) : fixer les objectifs, organiser le travail, animer et mobiliser les équipes, contrôler et évaluer les résultats.",
    "Le management stratégique fixe le cap : décisions prises par les dirigeants, coûteuses, à long terme, rares, risquées et difficiles à annuler.",
    "Le management opérationnel fait tourner l'organisation au quotidien : décisions de l'encadrement, moins coûteuses, à court terme, fréquentes et réversibles, au service de la stratégie.",
    "Évaluer, c'est comparer les résultats aux objectifs, en tenant compte des attentes des parties prenantes, puis corriger si besoin."
  ],
  sections: [
    { n: 'I', t: "Qu'est-ce que le management ?", parts: [
      { t: 'A. Diriger une organisation', html:
        "<p>Toute organisation poursuit un but. Pour l'atteindre, elle a besoin d'être <b>dirigée</b> : c'est le <mark>management</mark>. On peut le voir comme le <b>gouvernement</b> de l'organisation.</p><p>Manager, c'est faire travailler <b>ensemble</b> des personnes et des moyens (on parle de <b>production collective</b>) pour atteindre les <b>objectifs</b> fixés. Le manager n'est jamais totalement libre : il doit composer avec de nombreuses <mark>contraintes</mark> :</p><ul><li><b>humaines</b> : effectifs, compétences, motivation des salariés ;</li><li><b>financières</b> : budget limité, rentabilité à assurer ;</li><li><b>juridiques</b> : lois, règles de sécurité, droit du travail ;</li><li><b>environnementales</b> : pollution, énergie, attentes écologiques…</li></ul><p>Le <mark>manager</mark> est la personne qui exerce ces responsabilités : un chef d'entreprise, une directrice d'hôpital, un maire, la présidente d'une association…</p>" },
      { t: 'B. Management privé, management public', html:
        "<p>Toutes les organisations ont besoin d'être managées, qu'elles soient <b>privées</b> ou <b>publiques</b>. La démarche est la même, mais le contexte change :</p><ul><li>le <mark>management privé</mark> dirige une <b>entreprise</b> : il cherche la <b>rentabilité</b> et doit satisfaire en priorité ses <b>clients</b> et ses <b>propriétaires</b> (associés, actionnaires) ;</li><li>le <mark>management public</mark> dirige une <b>organisation publique</b> (commune, hôpital, lycée…) : il sert l'<b>intérêt général</b>, rend des comptes aux <b>citoyens</b> et aux <b>usagers</b>, et gère de l'argent public issu des impôts.</li></ul><p class=\"exr\"><b>Exemple réel</b> La Ville de Paris a fait de la baignade dans la Seine un héritage des Jeux de 2024 : à l'été 2025, trois sites de baignade gratuits ont ouvert au public. Un projet de management public, financé par l'argent public et pensé pour les habitants.</p>" },
      { t: 'C. Les quatre fonctions du management', html:
        "<p>Selon <b>Peter Drucker</b>, spécialiste américain du management, la démarche du manager repose sur <b>quatre fonctions</b>, chacune répondant à une question :</p><ul><li><mark>Fixer les objectifs</mark> : quels résultats veut-on obtenir, et pour quand ?</li><li><mark>Organiser le travail</mark> : comment produire, et comment répartir les tâches et les moyens entre les équipes ?</li><li><mark>Animer et mobiliser les équipes</mark> : comment donner envie aux salariés de s'impliquer ?</li><li><mark>Contrôler et évaluer</mark> : les résultats obtenus correspondent-ils aux objectifs ?</li></ul><p><i>Exemple : la gérante d'un restaurant veut servir 15 % de repas en plus cet été (objectif). Elle prévoit les plannings et les commandes (organisation), réunit son équipe et promet une prime si l'objectif est atteint (animation), puis compare chaque semaine le nombre de couverts à l'objectif (contrôle).</i></p><p>Pour remplir ces fonctions, le manager <b>prend des décisions</b>. Elles sont de deux natures : <b>stratégiques</b> ou <b>opérationnelles</b>.</p>" }
    ]},
    { n: 'II', t: 'Le management stratégique', parts: [
      { t: '', html:
        "<p>Le <mark>management stratégique</mark> fixe le <b>cap</b> de l'organisation : il définit ses grands objectifs pour qu'elle se <b>développe</b> et qu'elle <b>dure</b> (sa <mark>pérennité</mark>).</p><p>Il repose sur des <mark>décisions stratégiques</mark>. On les reconnaît à cinq traits :</p><ul><li><b>Qui décide ?</b> Le <b>sommet</b> de la hiérarchie : les dirigeants fixent les objectifs stratégiques et choisissent les moyens de les atteindre.</li><li><b>Avec quels moyens ?</b> Des <b>ressources importantes</b> : beaucoup d'argent, de personnel, de matériel…</li><li><b>Pour combien de temps ?</b> Le <b>long terme</b> : la décision engage l'avenir de l'organisation, dans un environnement qui change. L'avenir étant incertain, elle comporte une <b>prise de risque</b>.</li><li><b>À quelle fréquence ?</b> Elles sont <b>ponctuelles</b> : on les prend rarement.</li><li><b>Peut-on revenir en arrière ?</b> Difficilement : elles sont souvent <b>irréversibles</b>.</li></ul><p class=\"exr\"><b>Exemple réel</b> En janvier 2021, le groupe de luxe <b>LVMH</b> rachète le joaillier américain <b>Tiffany &amp; Co.</b> pour près de 16 milliards de dollars, le plus gros rachat de l'histoire du luxe. Décision prise par la direction du groupe, très coûteuse, pensée pour renforcer sa place dans la joaillerie pendant des années, et sur laquelle il est presque impossible de revenir : c'est une décision stratégique.</p>" }
    ]},
    { n: 'III', t: 'Le management opérationnel', parts: [
      { t: '', html:
        "<p>Le <mark>management opérationnel</mark> s'occupe de la <b>gestion courante</b> : il organise les activités de <b>tous les jours</b>. C'est lui qui <b>traduit en actions concrètes</b> les choix stratégiques des dirigeants.</p><p>Les <mark>décisions opérationnelles</mark> se reconnaissent aux mêmes questions :</p><ul><li><b>Qui décide ?</b> Le <b>personnel d'encadrement</b> : chef de service, chef de rayon, contremaître, superviseur, cadre intermédiaire…</li><li><b>Avec quels moyens ?</b> Des ressources <b>plus limitées</b> que pour une décision stratégique.</li><li><b>Pour combien de temps ?</b> Le <b>court terme</b>, parfois le moyen terme.</li><li><b>À quelle fréquence ?</b> Elles sont <b>fréquentes</b>, souvent quotidiennes.</li><li><b>Peut-on revenir en arrière ?</b> Oui : elles sont <b>réversibles</b>, on peut les corriger facilement.</li></ul><p>⚠️ Ces décisions ne sont pas prises au hasard : elles doivent <b>servir la stratégie</b> et rester <b>cohérentes</b> avec elle, sinon l'organisation n'atteindra pas ses objectifs.</p><p class=\"exr\"><b>Exemple réel</b> <b>Le Coq sportif</b>, équipementier des athlètes français pour les Jeux de Paris 2024, agrandit son usine de Romilly-sur-Seine (Aube), inaugurée en 2023 : c'est la décision stratégique. Pour faire tourner ces nouvelles lignes, il faut ensuite embaucher du personnel supplémentaire pour la production et organiser les équipes : ce sont des décisions opérationnelles.</p><p class=\"exr\"><b>Exemple réel</b> Pour la baignade dans la Seine, ouvrir des sites est un choix stratégique de la Ville de Paris. Chaque matin, la qualité de l'eau est analysée : si elle est mauvaise après de fortes pluies, le site est fermé pour la journée, puis rouvert dès que l'eau redevient bonne. Une décision quotidienne et réversible : elle est opérationnelle.</p>" }
    ]},
    { n: 'IV', t: "L'évaluation de l'efficacité du management", parts: [
      { t: '', html:
        "<p>Le management est <mark>efficace</mark> quand les <b>résultats obtenus</b> correspondent aux <b>objectifs</b> fixés. L'enjeu : rendre l'organisation plus <mark>performante</mark>.</p><p>Le manager doit donc <b>contrôler</b> régulièrement les résultats : chiffre d'affaires, nombre d'usagers, satisfaction des clients, budget dépensé… Il ne regarde pas seulement les chiffres : il tient compte de ce qu'attendent les <mark>parties prenantes</mark>, c'est-à-dire tous ceux qui sont concernés par l'activité de l'organisation :</p><ul><li>dans une <b>entreprise</b> : les actionnaires (des bénéfices), les clients (de la qualité à un bon prix), les salariés (un bon salaire, de bonnes conditions de travail)… ;</li><li>dans une <b>commune</b> : les électeurs et les habitants (des services publics de qualité, une bonne gestion de l'argent public)…</li></ul><p>Ignorer ces attentes peut créer des <b>tensions</b> ou des <b>conflits</b> (grève, perte de clients, mécontentement des habitants).</p><p>Si les résultats ne sont pas au rendez-vous, ou si les ressources ont été mal utilisées, le manager prend des <mark>mesures correctives</mark> : il ajuste ses décisions, voire ses objectifs.</p><p><i>Exemple : une salle de sport voulait 500 abonnés en juin, elle n'en a que 350. Le directeur analyse l'écart et réagit : nouveaux horaires d'ouverture, offre « parrainage », publicité sur les réseaux sociaux.</i></p>" }
    ]}
  ],
  vocab: [
    { m: 'Management', d: "Gouvernement d'une organisation privée ou publique : diriger une production collective, en tenant compte de nombreuses contraintes, pour atteindre les objectifs fixés." },
    { m: 'Manager', d: "Personne qui exerce le management : dirigeant, chef de service, maire, président d'association…" },
    { m: 'Contraintes', d: "Limites que le manager doit respecter : humaines, financières, juridiques, environnementales…" },
    { m: 'Management public', d: "Management d'une organisation publique : il sert l'intérêt général et gère de l'argent public sous le regard des citoyens et des usagers." },
    { m: 'Management stratégique', d: "Management qui fixe les grands objectifs de l'organisation pour assurer son développement et sa pérennité." },
    { m: 'Décision stratégique', d: "Décision prise par les dirigeants, qui mobilise beaucoup de ressources, engage le long terme, est rare, risquée et souvent irréversible." },
    { m: 'Management opérationnel', d: "Gestion courante de l'organisation : il met en œuvre concrètement les décisions stratégiques." },
    { m: 'Décision opérationnelle', d: "Décision prise par l'encadrement, avec moins de ressources, à court terme, fréquente et réversible." },
    { m: 'Pérennité', d: "Capacité d'une organisation à durer dans le temps." },
    { m: 'Irréversible', d: "Se dit d'une décision sur laquelle on ne peut pas (ou très difficilement) revenir." },
    { m: 'Parties prenantes', d: "Personnes ou groupes concernés par l'activité de l'organisation : actionnaires, salariés, clients, usagers, électeurs…" },
    { m: 'Mesures correctives', d: "Actions décidées après l'évaluation, quand les résultats ne correspondent pas aux objectifs." }
  ],
  /* Fiche de révision visuelle (voir js/visuel.js). ==…== surligne, **…** met en gras. */
  visuel: [
    { cover: true, sous: "Qu'est-ce que le management des organisations ?", points: [
      "Définir le ==management==",
      "Ses ==4 fonctions==",
      "Décisions ==stratégiques== et ==opérationnelles==",
      "==Évaluer== son efficacité"] },
    { titre: 'Le management', blocs: [
      { p: "Le ==gouvernement== des organisations, **privées** comme **publiques**." },
      { p: "Diriger une **production collective** pour atteindre les ==objectifs fixés==." },
      { box: 'Malgré des contraintes', t: "**humaines**, **financières**, **juridiques**, **environnementales**…" }] },
    { titre: 'Les 4 fonctions (Drucker)', blocs: [
      { grid: [
        { t: '1. Fixer', c: '#e8467f', d: 'les objectifs : quoi, pour quand ?' },
        { t: '2. Organiser', c: '#3b82f6', d: 'le travail : produire, répartir' },
        { t: '3. Animer', c: '#1fae6a', d: 'mobiliser et motiver les équipes' },
        { t: '4. Contrôler', c: '#f08a24', d: 'comparer résultats et objectifs' }] }] },
    { titre: 'Stratégique ou opérationnel ?', blocs: [
      { duo: [
        { t: 'Stratégique', c: '#8b5cf6', d: "Les **dirigeants** · ressources ==importantes== · ==long terme==, avec un risque · ponctuelle · souvent ==irréversible==" },
        { t: 'Opérationnel', c: '#1fae6a', d: "L'**encadrement** · moins de ressources · ==court terme== · fréquente · ==réversible==" }] },
      { p: "L'opérationnel ==met en œuvre== la stratégie : les deux doivent rester **cohérents**." }] },
    { titre: 'Deux exemples', blocs: [
      { box: 'Stratégique', t: "**LVMH** rachète **Tiffany** (2021) : ==16 milliards de dollars==, pour des années." },
      { box: 'Opérationnel', t: "**Le Coq sportif** agrandit son usine pour les JO… puis ==recrute== du personnel pour produire." }] },
    { titre: 'Évaluer le management', blocs: [
      { p: "Comparer les ==résultats== aux ==objectifs== : l'organisation est-elle **performante** ?" },
      { p: "Tenir compte des **parties prenantes** : actionnaires, clients, salariés, électeurs…" },
      { box: 'Si ça ne va pas', t: "==Mesures correctives== : on ajuste les décisions." }] },
    { titre: 'À retenir', blocs: [
      { li: [
        "Management = ==gouvernement== d'une organisation, privée ou publique.",
        "**4 fonctions** : fixer, organiser, animer, contrôler.",
        "**Stratégique** : dirigeants, long terme, coûteux, ==irréversible==.",
        "**Opérationnel** : encadrement, quotidien, ==réversible==.",
        "L'opérationnel ==sert== le stratégique.",
        "Évaluer, puis ==mesures correctives== si besoin."] }] }
  ],
  carte: {
    centre: ['Le management', 'des organisations'],
    branches: [
      { t: 'Définition', c: '#e8467f', f: ['Gouvernement des organisations', 'Privées et publiques', 'Production collective', 'Contraintes : humaines, financières…'] },
      { t: '4 fonctions', c: '#3b82f6', f: ['Fixer les objectifs', 'Organiser le travail', 'Animer, mobiliser', 'Contrôler, évaluer'] },
      { t: 'Stratégique', c: '#8b5cf6', f: ['Dirigeants', 'Ressources importantes', 'Long terme, risque', 'Ponctuel, irréversible', 'Ex. : LVMH rachète Tiffany'] },
      { t: 'Opérationnel', c: '#1fae6a', f: ['Encadrement', 'Moins de ressources', 'Court terme', 'Fréquent, réversible', 'Ex. : recruter pour produire'] },
      { t: 'Évaluation', c: '#f08a24', f: ['Résultats / objectifs', 'Performance', 'Parties prenantes', 'Mesures correctives'] }
    ]
  },
  flash: [
    { id: 'f1', r: 'Définition', q: 'Management', a: "Gouvernement d'une organisation, privée ou publique : diriger une production collective, malgré de nombreuses contraintes, pour atteindre les objectifs fixés." },
    { id: 'f2', r: 'Question de cours', q: 'Les 4 types de contraintes du manager', a: "Humaines, financières, juridiques, environnementales (liste non exhaustive)." },
    { id: 'f3', r: 'Question de cours', q: 'Management privé et management public : quelle différence ?', a: "Même démarche, mais le privé vise la rentabilité (clients, actionnaires) ; le public sert l'intérêt général avec de l'argent public (citoyens, usagers)." },
    { id: 'f4', r: 'Question de cours', q: 'Les 4 fonctions du management selon Peter Drucker', a: "Fixer les objectifs, organiser le travail, animer et mobiliser les équipes, contrôler et évaluer." },
    { id: 'f5', r: 'Question de cours', q: 'Fonction « fixer les objectifs » : quelle question ?', a: "Quels résultats veut-on atteindre, et dans quel délai ?" },
    { id: 'f6', r: 'Question de cours', q: 'Fonction « organiser le travail » : quelle question ?', a: "Comment produire et comment répartir les tâches et les moyens entre les équipes ?" },
    { id: 'f7', r: 'Question de cours', q: 'Fonction « animer et mobiliser » : quelle question ?', a: "Comment impliquer et motiver les salariés ?" },
    { id: 'f8', r: 'Question de cours', q: 'Fonction « contrôler et évaluer » : quelle question ?', a: "Les résultats obtenus correspondent-ils aux objectifs fixés ?" },
    { id: 'f9', r: 'Définition', q: 'Management stratégique', a: "Management qui fixe les grands objectifs de l'organisation pour assurer son développement et sa pérennité." },
    { id: 'f10', r: 'Question de cours', q: 'Les 5 caractéristiques d’une décision stratégique', a: "Prise par les dirigeants · ressources importantes · long terme (avec un risque) · ponctuelle · souvent irréversible." },
    { id: 'f11', r: 'Question de cours', q: 'Pourquoi une décision stratégique est-elle risquée ?', a: "Elle engage l'organisation sur le long terme, alors que l'avenir et l'environnement sont incertains." },
    { id: 'f12', r: 'Exemple', q: 'Un exemple réel de décision stratégique', a: "LVMH rachète Tiffany & Co. en 2021 pour près de 16 milliards de dollars." },
    { id: 'f13', r: 'Définition', q: 'Management opérationnel', a: "Gestion courante de l'organisation : il met en œuvre concrètement les décisions stratégiques." },
    { id: 'f14', r: 'Question de cours', q: 'Les 5 caractéristiques d’une décision opérationnelle', a: "Prise par l'encadrement · moins de ressources · court (ou moyen) terme · fréquente · réversible." },
    { id: 'f15', r: 'Question de cours', q: 'Qui prend les décisions opérationnelles ?', a: "Le personnel d'encadrement : chef de service, chef de rayon, contremaître, superviseur, cadre intermédiaire…" },
    { id: 'f16', r: 'Question de cours', q: 'Quel lien entre décisions opérationnelles et stratégiques ?', a: "Les décisions opérationnelles doivent servir la stratégie et rester cohérentes avec elle, pour que les objectifs soient atteints." },
    { id: 'f17', r: 'Exemple', q: 'Un exemple réel de décision opérationnelle', a: "Le Coq sportif agrandit son usine pour les JO (stratégique), puis recrute du personnel pour la production (opérationnel)." },
    { id: 'f18', r: 'Vocabulaire', q: 'Pérennité', a: "Capacité d'une organisation à durer dans le temps." },
    { id: 'f19', r: 'Vocabulaire', q: 'Réversible / irréversible', a: "Réversible : on peut revenir dessus facilement. Irréversible : on ne peut pas (ou très difficilement) revenir en arrière." },
    { id: 'f20', r: 'Question de cours', q: "Quand le management est-il efficace ?", a: "Quand les résultats obtenus correspondent aux objectifs fixés : l'organisation est alors plus performante." },
    { id: 'f21', r: 'Définition', q: 'Parties prenantes', a: "Tous ceux qui sont concernés par l'activité de l'organisation : actionnaires, clients, salariés, usagers, électeurs…" },
    { id: 'f22', r: 'Question de cours', q: 'Pourquoi tenir compte des parties prenantes ?', a: "Pour éviter les tensions et les conflits que peuvent provoquer les décisions du manager." },
    { id: 'f23', r: 'Vocabulaire', q: 'Mesures correctives', a: "Actions décidées après l'évaluation pour corriger un écart entre les résultats et les objectifs." },
    { id: 'f24', r: 'Méthode', q: 'Comment repérer une décision stratégique ?', a: "Se poser 5 questions : qui décide ? quelles ressources ? quel horizon ? quelle fréquence ? peut-on revenir en arrière ?" },
    { id: 'f25', r: 'Exemple', q: 'Baignade dans la Seine : fermer un site un jour de pluie, c’est…', a: "Une décision opérationnelle : quotidienne et réversible, au service du choix stratégique d'ouvrir la baignade." }
  ],
  qcm: [
    { q: "Le management, c'est…", c: "le gouvernement des organisations", d: ["uniquement la gestion des salariés d'une entreprise", "la comptabilité d'une organisation", "l'ensemble des lois qui encadrent les entreprises"], e: "Il dirige l'organisation dans son ensemble pour atteindre ses objectifs." },
    { q: "Le management concerne…", c: "les organisations privées et publiques", d: ["seulement les entreprises privées", "seulement les grandes entreprises cotées en Bourse", "seulement les administrations"], e: "Toute organisation a besoin d'être dirigée : entreprise, commune, hôpital, association…" },
    { q: "Un budget limité est une contrainte…", c: "financière", d: ["juridique", "environnementale", "humaine liée aux compétences des salariés"], e: "Les contraintes financières portent sur l'argent disponible." },
    { q: "Respecter le droit du travail est une contrainte…", c: "juridique", d: ["financière", "environnementale", "humaine"], e: "Les contraintes juridiques viennent des lois et des règlements." },
    { q: "Le management public se distingue par…", c: "la recherche de l'intérêt général", d: ["la recherche du profit pour les actionnaires", "l'absence totale de contraintes", "l'absence d'objectifs à atteindre"], e: "Il gère de l'argent public au service des citoyens et des usagers." },
    { q: "Les quatre fonctions du management ont été décrites par…", c: "Peter Drucker", d: ["Adam Smith", "Henri Fayol, ingénieur des mines", "Karl Marx"], e: "Peter Drucker : fixer, organiser, animer, contrôler." },
    { q: "« Quels résultats atteindre, et pour quand ? » correspond à la fonction…", c: "fixer les objectifs", d: ["organiser le travail", "animer et mobiliser les équipes", "contrôler et évaluer l'efficacité"], e: "On définit le résultat visé et le délai." },
    { q: "Répartir les tâches entre les équipes relève de la fonction…", c: "organiser le travail", d: ["fixer les objectifs", "contrôler", "animer et mobiliser les salariés"], e: "Organiser = produire et répartir le travail et les moyens." },
    { q: "Une prime pour motiver les salariés relève de la fonction…", c: "animer et mobiliser", d: ["fixer les objectifs", "organiser la production", "contrôler les résultats obtenus"], e: "Animer, c'est impliquer et motiver les ressources humaines." },
    { q: "Comparer les ventes du mois à l'objectif relève de la fonction…", c: "contrôler et évaluer", d: ["fixer les objectifs", "organiser le travail", "animer et mobiliser les équipes"], e: "On vérifie que les résultats correspondent aux objectifs." },
    { q: "Le management stratégique a pour but…", c: "d'assurer le développement et la pérennité", d: ["de gérer les plannings de la semaine pour chaque salarié", "de régler les problèmes du quotidien", "de remplacer un salarié absent"], e: "Il fixe les grands objectifs pour que l'organisation se développe et dure." },
    { q: "Les décisions stratégiques sont prises par…", c: "les dirigeants", d: ["les chefs de rayon", "les clients de l'organisation", "les salariés sans fonction d'encadrement"], e: "Elles relèvent du niveau hiérarchique le plus élevé." },
    { q: "Une décision stratégique engage l'organisation…", c: "sur le long terme", d: ["pour la journée", "pour la semaine à venir", "pour une durée très courte"], e: "Elle engage l'avenir, d'où une prise de risque." },
    { q: "Une décision stratégique est souvent…", c: "irréversible", d: ["prise chaque jour", "sans aucun risque", "prise par un superviseur"], e: "Il est difficile, voire impossible, de revenir en arrière." },
    { q: "Pourquoi une décision stratégique comporte-t-elle un risque ?", c: "L'avenir est incertain", d: ["Elle coûte très peu d'argent", "Elle est prise sans réfléchir", "Elle concerne seulement le quotidien"], e: "Elle engage le long terme dans un environnement qui change." },
    { q: "Les décisions stratégiques sont…", c: "ponctuelles", d: ["quotidiennes", "prises plusieurs fois par jour", "prises au hasard par les employés"], e: "On les prend rarement." },
    { q: "Le rachat de Tiffany & Co. par LVMH est une décision…", c: "stratégique", d: ["opérationnelle", "quotidienne et réversible", "prise par un chef de rayon"], e: "Direction du groupe, 16 milliards de dollars, long terme, quasi irréversible." },
    { q: "Le management opérationnel concerne…", c: "la gestion courante", d: ["la fixation des grands objectifs", "le rachat d'autres entreprises", "le choix de s'installer dans un nouveau pays"], e: "Il organise les activités quotidiennes." },
    { q: "Le management opérationnel sert à…", c: "mettre en œuvre la stratégie", d: ["remplacer les décisions des dirigeants", "fixer la stratégie de l'organisation", "décider des grands rachats"], e: "Il traduit concrètement les décisions stratégiques." },
    { q: "Les décisions opérationnelles sont prises par…", c: "l'encadrement", d: ["le conseil d'administration", "les actionnaires", "les dirigeants au sommet de la hiérarchie"], e: "Chef de service, chef de rayon, contremaître, superviseur…" },
    { q: "Une décision opérationnelle vise…", c: "le court terme", d: ["le très long terme", "l'avenir de l'organisation sur vingt ans", "uniquement les grands investissements"], e: "Court terme, parfois moyen terme." },
    { q: "Les décisions opérationnelles sont…", c: "réversibles", d: ["toujours irréversibles", "prises une fois tous les dix ans", "plus coûteuses que les stratégiques"], e: "On peut facilement les corriger." },
    { q: "Par rapport aux décisions stratégiques, les décisions opérationnelles sont…", c: "plus fréquentes", d: ["plus rares", "plus coûteuses", "plus risquées pour l'avenir de l'organisation"], e: "Elles sont souvent quotidiennes." },
    { q: "Établir le planning de la semaine des caissiers est une décision…", c: "opérationnelle", d: ["stratégique", "irréversible", "prise par les actionnaires"], e: "Fréquente, peu coûteuse, à court terme, réversible." },
    { q: "Ouvrir une usine dans un nouveau pays est une décision…", c: "stratégique", d: ["opérationnelle", "quotidienne", "facile à annuler le lendemain"], e: "Ressources importantes, long terme, risque, difficile à annuler." },
    { q: "Fermer un site de baignade un jour de pluie est une décision…", c: "opérationnelle", d: ["stratégique", "irréversible", "prise une fois pour toutes"], e: "Quotidienne et réversible : le site rouvre quand l'eau redevient bonne." },
    { q: "Les décisions opérationnelles doivent…", c: "être cohérentes avec la stratégie", d: ["contredire les décisions stratégiques", "être prises sans tenir compte des objectifs", "remplacer les objectifs fixés"], e: "Elles servent la stratégie pour atteindre les objectifs." },
    { q: "Le management est efficace quand…", c: "les résultats atteignent les objectifs", d: ["les salariés travaillent le plus longtemps possible", "l'organisation dépense tout son budget", "les décisions ne changent jamais"], e: "On compare résultats et objectifs." },
    { q: "Pour évaluer, le manager tient compte…", c: "des parties prenantes", d: ["uniquement de son avis personnel", "seulement des concurrents", "uniquement de la météo"], e: "Actionnaires, clients, salariés, électeurs… ont des attentes." },
    { q: "Pour un maire, une partie prenante importante est…", c: "les électeurs", d: ["les actionnaires", "les concurrents", "les fournisseurs étrangers d'une entreprise privée"], e: "Les électeurs et habitants attendent des services publics de qualité." },
    { q: "Si les résultats sont inférieurs aux objectifs, le manager…", c: "prend des mesures correctives", d: ["ne change rien", "supprime toutes les décisions opérationnelles", "attend l'année suivante sans agir"], e: "Il ajuste ses décisions, voire ses objectifs." },
    { q: "Ignorer les attentes des parties prenantes peut provoquer…", c: "des tensions", d: ["une hausse automatique des ventes", "une baisse des contraintes juridiques", "la disparition des objectifs"], e: "Tensions et conflits : grève, perte de clients, mécontentement." }
  ],
  vf: [
    { s: "Le management ne concerne que les entreprises privées.", v: false, e: "Les organisations publiques (communes, hôpitaux…) sont aussi managées." },
    { s: "Le management consiste à atteindre des objectifs malgré des contraintes.", v: true, e: "Contraintes humaines, financières, juridiques, environnementales…" },
    { s: "Le management public sert l'intérêt général.", v: true, e: "Il gère de l'argent public au service des citoyens et des usagers." },
    { s: "Peter Drucker a défini quatre fonctions du management.", v: true, e: "Fixer, organiser, animer, contrôler." },
    { s: "Motiver les salariés relève de la fonction « fixer les objectifs ».", v: false, e: "C'est la fonction « animer et mobiliser les équipes »." },
    { s: "Contrôler, c'est vérifier que les résultats correspondent aux objectifs.", v: true, e: "C'est la quatrième fonction." },
    { s: "Le management stratégique vise la pérennité de l'organisation.", v: true, e: "Il fixe les grands objectifs pour qu'elle se développe et dure." },
    { s: "Les décisions stratégiques sont prises par les chefs de service.", v: false, e: "Elles sont prises par les dirigeants, au sommet de la hiérarchie." },
    { s: "Une décision stratégique mobilise des ressources importantes.", v: true, e: "Financières, humaines, matérielles…" },
    { s: "Une décision stratégique est sans risque.", v: false, e: "Elle engage le long terme, alors que l'avenir est incertain." },
    { s: "Les décisions stratégiques sont prises tous les jours.", v: false, e: "Elles sont ponctuelles." },
    { s: "Une décision stratégique est souvent irréversible.", v: true, e: "Revenir en arrière est très difficile." },
    { s: "Le rachat de Tiffany par LVMH est une décision stratégique.", v: true, e: "16 milliards de dollars, long terme, décision de la direction." },
    { s: "Le management opérationnel concerne la gestion quotidienne.", v: true, e: "Il organise les activités de tous les jours." },
    { s: "Les décisions opérationnelles sont irréversibles.", v: false, e: "Elles sont réversibles : on peut les corriger facilement." },
    { s: "Les décisions opérationnelles sont plus fréquentes que les décisions stratégiques.", v: true, e: "Elles sont souvent quotidiennes." },
    { s: "Une décision opérationnelle mobilise plus de ressources qu'une décision stratégique.", v: false, e: "Elle en mobilise moins." },
    { s: "Les décisions opérationnelles peuvent contredire la stratégie.", v: false, e: "Elles doivent la servir et rester cohérentes avec elle." },
    { s: "Recruter du personnel pour faire tourner une usine agrandie est une décision opérationnelle.", v: true, e: "C'est la mise en œuvre concrète de la décision stratégique (Le Coq sportif)." },
    { s: "Le management est efficace quand les résultats correspondent aux objectifs.", v: true, e: "L'organisation est alors plus performante." },
    { s: "Les clients et les salariés sont des parties prenantes.", v: true, e: "Comme les actionnaires, les usagers ou les électeurs." },
    { s: "Après l'évaluation, le manager ne peut plus rien changer.", v: false, e: "Il peut prendre des mesures correctives." }
  ]
});
