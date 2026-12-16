/* Management 1re STMG · Thème 1 · Chapitre 2 : La diversité des organisations
   QCM : la PREMIÈRE option (c) est la bonne réponse ; l'ordre est mélangé à l'affichage.
   Règle : la bonne réponse ne doit jamais être la plus longue (vérifié par tests/verifier-qcm.js). */
window.CHAPITRES = window.CHAPITRES || [];
window.CHAPITRES.push({
  id: 't1c2',
  niv: '1re',
  mat: 'management',
  q: '1.2', // question du programme officiel (js/programmes.js)
  matiere: 'Management · 1re STMG',
  theme: 'Thème 1 : À la rencontre du management des organisations',
  court: 'Ch. 2 · Diversité des organisations',
  titre: 'La diversité des organisations',
  capacite: "Identifier les critères et les spécificités permettant de distinguer les grandes catégories d'organisations · Caractériser une organisation donnée",
  notions: ['Finalités, buts', 'Biens et services : marchands / non marchands', 'Secteur privé / public, partenariats public / privé', 'Financement privé / public', "Entreprises privées, organisations et entreprises publiques, participation de l'État", 'Organisations de la société civile : associations, ONG, syndicats, fondations'],
  intro: "Entreprise, mairie, hôpital, club de foot, syndicat… Les organisations ne se ressemblent pas : elles n'ont ni le même but, ni les mêmes moyens, ni la même taille. On apprend ici à les ranger en grandes familles, à les décrire avec des critères précis, puis à voir comment elles travaillent ensemble.",
  essentiel: [
    "Trois grandes familles : les entreprises privées (but lucratif), les organisations publiques (intérêt général) et les organisations de la société civile (but non lucratif).",
    "L'entreprise privée a une finalité avant tout économique (faire du profit pour durer), mais aussi sociale, sociétale et environnementale : c'est la démarche RSE.",
    "Les organisations publiques assurent des missions de service public ; certaines entreprises publiques (EDF, La Poste, SNCF) agissent toutefois dans un cadre marchand.",
    "Pour caractériser une organisation : but et finalités, secteur, secteur d'activité, type de production, statut juridique, taille, champ géographique, nationalité et ressources.",
    "Les organisations collaborent : partenariats public-privé (PPP) et partenariats entre entreprises et organisations de la société civile."
  ],
  sections: [
    { n: 'I', t: 'Les finalités des organisations', parts: [
      { t: 'A. Les entreprises privées', html:
        "<p>Une <mark>entreprise privée</mark> a pour propriétaires <b>une ou plusieurs personnes privées</b>. Elle fabrique ou vend des <b>biens et des services marchands</b>, c'est-à-dire vendus à un prix. Elle cherche à <b>faire du profit</b> : son <mark>but</mark> est <b>lucratif</b>.</p><p>Sa <mark>finalité</mark> première est <b>économique et financière</b> : dégager des bénéfices, sans lesquels elle ne pourrait pas <b>durer</b> (pérennité). Aujourd'hui, on attend aussi d'elle qu'elle poursuive d'autres finalités :</p><ul><li><b>Sociale</b> : prendre soin de ses salariés (conditions de travail, formation, sécurité).</li><li><b>Sociétale</b> : agir pour la société dans son ensemble, par exemple en soutenant une cause humanitaire ou un événement culturel.</li><li><b>Environnementale</b> : limiter les effets de son activité sur la planète (déchets, énergie, pollution).</li></ul><p>Quand une entreprise intègre ces préoccupations à sa stratégie, on parle de <mark>RSE</mark> : responsabilité sociétale des entreprises.</p>" },
      { t: 'B. Les organisations et les entreprises publiques', html:
        "<p>Les <mark>organisations publiques</mark> dépendent de <b>l'État</b> ou des <b>collectivités</b>. La plupart rendent des <b>services non marchands</b>, gratuits ou presque : elles ne cherchent pas le profit (<b>but non lucratif</b>).</p><p>Elles existent pour assurer un <mark>service public</mark> et servent <b>l'intérêt général</b>, c'est-à-dire celui de toute la population. On les range en quatre groupes :</p><ul><li><b>administrations centrales</b> : elles agissent pour tout le pays (ministères, France Travail…) ;</li><li><b>administrations locales</b> : les <b>collectivités territoriales</b> (régions, départements, communes…) ;</li><li><b>administrations de sécurité sociale</b> : hôpitaux publics, caisses d'assurance maladie, caisses de retraite… ;</li><li><mark>entreprises publiques</mark> : l'État en possède <b>plus de la moitié</b> du capital.</li></ul><p>⚠️ Les entreprises publiques font exception : contrairement aux administrations, beaucoup <b>vendent</b> leurs biens ou services sur un marché (La Poste, la SNCF…).</p>" },
      { t: 'C. Les organisations de la société civile (OSC)', html:
        "<p>Les <mark>organisations de la société civile</mark> (OSC) ne sont ni des entreprises, ni des administrations. Elles <b>ne cherchent pas le profit</b> (but non lucratif) et défendent un projet : <b>humanitaire, social, culturel, sportif, artistique</b>… Elles rendent service à leurs <b>membres</b> ou à un <b>public</b> qu'elles veulent aider.</p><ul><li><mark>Associations</mark> : des personnes se réunissent librement autour d'une passion, d'un projet ou d'une cause. <i>Ex. : un club de sport, les Restos du cœur.</i></li><li><mark>Syndicats</mark> : ils représentent et défendent les <b>intérêts d'une profession</b> ou des salariés. <i>Ex. : la CGT.</i></li><li><mark>Fondations</mark> : elles naissent d'un <b>don</b> (argent, biens) affecté à une œuvre d'intérêt général. <i>Ex. : l'Institut Pasteur, pour la recherche médicale.</i></li><li><mark>ONG</mark> (organisations non gouvernementales) : souvent internationales, elles agissent sans dépendre des États, pour une cause d'intérêt public. <i>Ex. : Greenpeace.</i></li></ul>" }
    ]},
    { n: 'II', t: "Les éléments caractéristiques d'une organisation", parts: [
      { t: '', html:
        "<p>Pour décrire une organisation sans rien oublier, on passe en revue une série de <b>critères</b> :</p><ul><li><mark>Ce qu'elle produit</mark> : des <b>biens</b> (on peut les toucher : un vélo, du pain) ou des <b>services</b> (on ne peut pas les toucher : un cours, un soin). Ils sont <b>marchands</b> s'ils sont vendus à un prix (c'est le cas des entreprises privées), <b>non marchands</b> s'ils sont gratuits ou presque (c'est le cas des administrations).</li><li><mark>Secteur d'activité</mark> : <b>primaire</b> quand on tire directement parti de la nature (agriculture, pêche, exploitation des forêts ou des mines) ; <b>secondaire</b> quand on transforme des matières en produits (industrie, bâtiment) ; <b>tertiaire</b> pour tous les services, marchands ou non.</li><li><mark>Statut juridique</mark> : la forme choisie (SARL, SA, association, administration…) ; elle fixe les règles et les obligations de l'organisation et pèse sur son fonctionnement et son développement.</li><li><mark>Nationalité</mark> : le pays où se trouve son <b>siège social</b>.</li><li><mark>Origine du financement</mark> : <b>entreprises privées</b> → surtout de l'argent privé (apports des propriétaires, emprunts, bénéfices), parfois une subvention ; <b>administrations</b> → surtout les impôts et les cotisations, plus parfois une participation de l'usager ; <b>entreprises publiques</b> → le soutien de l'État et le chiffre d'affaires de leurs ventes ; <b>OSC</b> → cotisations des membres, subventions, dons et legs, et parfois des ventes, dont les bénéfices restent dans l'organisation.</li><li><mark>Taille</mark>, mesurée par le <b>nombre de salariés</b> : <b>TPE</b> moins de 10 ; <b>PME</b> de 10 à 249 ; <b>ETI</b> de 250 à 4 999 ; <b>GE</b> 5 000 et plus.</li><li><mark>Champ d'action géographique</mark> : jusqu'où va son activité : <b>locale</b>, <b>nationale</b> ou <b>internationale</b>.</li><li><mark>Ressources</mark> : <b>humaines, financières, matérielles, immatérielles et technologiques</b> (voir le chapitre 1).</li></ul><p>On y ajoute le <b>but</b> et les <b>finalités</b> (partie I) : la grille complète est dans la fiche méthode « Caractériser une organisation ».</p>" }
    ]},
    { n: 'III', t: "Les relations entre les différents types d'organisation", parts: [
      { t: 'A. Les partenariats public-privé (PPP)', html:
        "<p>Pour réaliser un grand projet (une ligne de train, un hôpital, un stade), l'État ou une collectivité n'a pas toujours l'argent nécessaire tout de suite. Il peut alors signer un <mark>partenariat public-privé</mark> (PPP) avec une <b>entreprise privée</b>.</p><p>C'est un <b>contrat sur une longue période</b> : l'entreprise <b>finance, construit ou exploite</b> l'équipement ou le service public ; en retour, elle reçoit une <b>rémunération étalée</b> sur de nombreuses années.</p><p><i>Exemple : la ligne à grande vitesse Tours–Bordeaux (LGV Sud Europe Atlantique), ouverte en 2017. Le contrat, signé en 2011, court sur 50 ans, jusqu'en 2061. LISEA, une filiale du groupe VINCI, a construit la ligne et l'entretient et l'exploite. Elle a coûté 7,7 milliards d'euros. Pour se rémunérer, LISEA fait payer un péage aux compagnies dont les trains roulent sur la ligne.</i></p>" },
      { t: 'B. Entreprises privées et organisations de la société civile', html:
        "<p>Une <b>entreprise privée</b> et une <b>OSC</b> peuvent aussi s'associer. Pour l'entreprise, c'est une façon de montrer sa <mark>finalité sociétale</mark> ; pour l'OSC, c'est un moyen d'obtenir de l'aide.</p><p><i>Exemple : depuis 2018, la marque française d'accessoires <b>Cabaïa</b> (sacs à dos, bonnets, chaussettes…) soutient la <b>SPA</b> (Société protectrice des animaux). Elle vend des packs de chaussettes en édition limitée dont <b>tous les bénéfices</b> sont reversés à l'association, soit 10 euros par pack. Ses salariés font aussi du bénévolat à la SPA. L'association obtient des <b>ressources financières</b> et gagne en <b>visibilité</b> auprès des clients de la marque ; Cabaïa, elle, met en avant sa <b>finalité sociétale</b>.</i></p>" }
    ]}
  ],
  vocab: [
    { m: 'But', d: "Ce que l'organisation cherche à réaliser par son activité : lucratif (faire du profit) ou non lucratif." },
    { m: 'Finalité', d: "Raison d'être de l'organisation, ce vers quoi elle tend : économique, sociale, sociétale, environnementale, intérêt général, intérêt des adhérents…" },
    { m: 'Bien ou service marchand', d: "Bien ou service vendu sur un marché à un prix qui couvre au moins son coût de production." },
    { m: 'Service non marchand', d: "Service fourni gratuitement ou à un prix très inférieur à son coût de production (financé surtout par l'impôt)." },
    { m: 'RSE', d: "Responsabilité sociétale des entreprises : prise en compte des finalités sociales, sociétales et environnementales en plus de la finalité économique." },
    { m: 'Intérêt général', d: "Ce qui profite à l'ensemble de la population, et non à quelques personnes : c'est la finalité des organisations publiques." },
    { m: 'Entreprise publique', d: "Entreprise détenue majoritairement par l'État ; certaines agissent dans un cadre marchand (EDF, La Poste, SNCF)." },
    { m: 'Organisation de la société civile (OSC)', d: "Organisation à but non lucratif, ni publique ni entreprise : associations, syndicats, fondations, ONG." },
    { m: 'Partenariat public-privé (PPP)', d: "Contrat de longue durée par lequel une entreprise privée finance, construit ou gère un équipement ou un service public, contre une rémunération étalée sur plusieurs années." }
  ],
  /* Fiche de révision visuelle (voir js/visuel.js). ==…== surligne, **…** met en gras. */
  visuel: [
    { cover: true, sous: 'Comment appréhender la diversité des organisations ?', points: [
      "Les ==finalités== des organisations",
      "Les ==critères== pour les caractériser",
      "Les ==partenariats== entre organisations"] },
    { titre: '3 grandes familles', blocs: [
      { grid: [
        { t: 'Entreprises privées', c: '#e8467f', d: 'but lucratif · biens et services marchands' },
        { t: 'Organisations publiques', c: '#3b82f6', d: "intérêt général · services non marchands" },
        { t: 'Société civile (OSC)', c: '#1fae6a', d: 'but non lucratif · adhérents ou population' }] }] },
    { titre: "L'entreprise privée", blocs: [
      { p: "But ==lucratif== : faire du profit. Finalité **économique et financière** : durer (pérennité)." },
      { box: 'Mais aussi (démarche RSE)', t: "Finalité ==sociale== (salariés), ==sociétale== (actions humanitaires, culturelles…) et ==environnementale== (planète)." }] },
    { titre: 'Les organisations publiques', blocs: [
      { p: "Rattachées à l'**État**, but ==non lucratif==, missions de ==service public== pour l'**intérêt général**." },
      { li: [
        "**Administrations centrales** : ministères, France Travail",
        "**Administrations locales** : régions, départements, communes",
        "**Sécurité sociale** : hôpitaux, retraites",
        "**Entreprises publiques** : détenues majoritairement par l'État, parfois ==marchandes== (EDF, SNCF)"] }] },
    { titre: 'La société civile (OSC)', blocs: [
      { p: "But ==non lucratif== : satisfaire leurs **adhérents** ou une population." },
      { li: [
        "==Associations== : un projet commun (Restos du cœur)",
        "==Syndicats== : intérêts professionnels (CGT)",
        "==Fondations== : créées par des donateurs (Institut Pasteur)",
        "==ONG== : intérêt public (Greenpeace)"] }] },
    { titre: 'Les critères pour caractériser', blocs: [
      { li: [
        "**But** et **finalités**",
        "**Production** : ==marchande== ou ==non marchande==",
        "**Secteur** : privé ou public",
        "**Secteur d'activité** : primaire, secondaire, tertiaire",
        "**Statut juridique** · **nationalité** (siège social)",
        "**Taille** : ==TPE <10== · ==PME <250== · ==ETI <5 000== · ==GE==",
        "**Champ géographique** : local, national, international",
        "**Ressources** : humaines, financières, matérielles, immatérielles"] }] },
    { titre: 'Les organisations coopèrent', blocs: [
      { box: 'Partenariat public-privé', t: "Contrat ==de longue durée== : l'entreprise **finance, construit ou gère** un équipement public et est payée sur plusieurs années. Ex. : LGV Tours–Bordeaux (LISEA)." },
      { box: 'Entreprise + association', t: "L'entreprise reverse une part de ses bénéfices : elle montre sa ==finalité sociétale==." }] },
    { titre: 'À retenir', blocs: [
      { li: [
        "**Lucratif** = entreprises privées ; **non lucratif** = publiques et OSC.",
        "⚠️ **Exception** : les ==entreprises publiques== (EDF, SNCF) sont lucratives.",
        "Organisations publiques : ==intérêt général== et service public.",
        "Pour **caractériser** une organisation : but, finalités, production, statut, taille, zone, ==ressources==… (voir la fiche méthode).",
        "Public et privé collaborent : les ==PPP==."] }] }
  ],
  carte: {
    centre: ['La diversité', 'des organisations'],
    branches: [
      { t: 'Entreprises privées', c: '#e8467f', f: ['But lucratif', 'Finalité économique', 'Sociale, sociétale, environnementale', 'Démarche RSE'] },
      { t: 'Organisations publiques', c: '#3b82f6', f: ['Intérêt général', 'Service public non marchand', 'Centrales · locales · sécurité sociale', 'Entreprises publiques (EDF)'] },
      { t: 'Société civile', c: '#1fae6a', f: ['But non lucratif', 'Associations', 'Syndicats', 'Fondations · ONG'] },
      { t: 'Critères', c: '#f08a24', f: ['But · finalités', 'Production · secteur', 'Statut · nationalité', 'Taille : TPE, PME, ETI, GE', 'Champ géographique', 'Ressources'] },
      { t: 'Partenariats', c: '#8b5cf6', f: ['PPP : collectivité + entreprise', 'Longue durée', 'Ex. : LGV Tours–Bordeaux', 'Entreprise + association'] }
    ]
  },
  flash: [
    { id: 'f1', r: 'Définition', q: 'Entreprise privée', a: "Organisation appartenant à un individu ou un groupe d'individus, qui produit et/ou vend des biens et services marchands. But lucratif." },
    { id: 'f2', r: 'Question de cours', q: "Finalité principale de l'entreprise privée", a: "Économique et financière : réaliser des profits pour assurer sa pérennité." },
    { id: 'f3', r: 'Question de cours', q: "Les 3 autres finalités de l'entreprise privée", a: "Sociale (bien-être des salariés), sociétale (actions humanitaires, caritatives, culturelles), environnementale (impact sur la planète)." },
    { id: 'f4', r: 'Vocabulaire', q: 'RSE', a: "Responsabilité sociétale des entreprises : elles intègrent des finalités sociales, sociétales et environnementales." },
    { id: 'f5', r: 'Définition', q: 'Organisations publiques', a: "Organisations rattachées à l'État, qui proposent surtout des services non marchands (but non lucratif) pour satisfaire l'intérêt général." },
    { id: 'f6', r: 'Question de cours', q: 'Les 4 catégories d’organisations publiques', a: "Administrations publiques centrales, administrations publiques locales, administrations de sécurité sociale, entreprises publiques." },
    { id: 'f7', r: 'Exemple', q: 'Administrations publiques centrales', a: "Les ministères, France Travail…" },
    { id: 'f8', r: 'Exemple', q: 'Administrations publiques locales', a: "Les collectivités territoriales : régions, départements, communes…" },
    { id: 'f9', r: 'Exemple', q: 'Administrations de sécurité sociale', a: "Hôpitaux, régimes de sécurité sociale, régimes de retraite complémentaire…" },
    { id: 'f10', r: 'Définition', q: 'Entreprise publique', a: "Entreprise détenue majoritairement par l'État. Certaines agissent dans un cadre marchand : EDF, La Poste, la SNCF." },
    { id: 'f11', r: 'Définition', q: 'Organisations de la société civile (OSC)', a: "Organisations sans but lucratif, ni entreprises ni administrations, qui défendent un projet (humanitaire, social, culturel, sportif…) au service de leurs membres ou d'un public." },
    { id: 'f12', r: 'Définition', q: 'Association', a: "Regroupement de personnes volontaires autour d'un projet commun ou pour défendre une cause. Ex. : les Restos du cœur." },
    { id: 'f13', r: 'Définition', q: 'Syndicat', a: "Association de personnes qui défendent des intérêts professionnels communs. Ex. : la CGT." },
    { id: 'f14', r: 'Définition', q: 'Fondation', a: "Organisation créée par des donateurs pour accomplir une œuvre d'intérêt général. Ex. : l'Institut Pasteur." },
    { id: 'f15', r: 'Définition', q: 'ONG', a: "Organisation non gouvernementale : organisation d'intérêt public. Ex. : Greenpeace." },
    { id: 'f16', r: 'Question de cours', q: "Les critères pour caractériser une organisation", a: "But et finalités, secteur (privé ou public), secteur d'activité, type de production, statut juridique, taille, champ géographique, nationalité, ressources (humaines, financières, matérielles, immatérielles, technologiques)." },
    { id: 'f17', r: 'Question de cours', q: "Les 3 secteurs d'activité", a: "Primaire : ressources naturelles. Secondaire : transformation des matières premières. Tertiaire : services marchands et non marchands." },
    { id: 'f18', r: 'Question de cours', q: "Comment déterminer la nationalité d'une organisation ?", a: "Par le lieu de son siège social." },
    { id: 'f19', r: 'Question de cours', q: 'Les 4 tailles d’entreprise', a: "TPE : moins de 10 salariés. PME : 10 à 249. ETI : 250 à 4 999. GE : 5 000 ou plus." },
    { id: 'f20', r: 'Question de cours', q: 'Financement des entreprises privées', a: "Financements privés (emprunts, bénéfices…), parfois des subventions publiques." },
    { id: 'f21', r: 'Question de cours', q: 'Financement des organisations publiques', a: "Surtout la fiscalité (impôts et cotisations), plus une partie du prix payée par l'usager." },
    { id: 'f22', r: 'Question de cours', q: 'Financement des OSC', a: "Cotisations, subventions, dons et legs, parfois des ventes, dont les bénéfices restent dans l'organisation." },
    { id: 'f23', r: 'Vocabulaire', q: 'Partenariat public-privé (PPP)', a: "Contrat de longue durée entre une collectivité et une entreprise privée qui finance, construit ou gère un équipement public, payée sur plusieurs années." },
    { id: 'f24', r: 'Question de cours', q: 'Pourquoi les PPP existent-ils ?', a: "L'État ou les collectivités n'ont pas toujours les moyens financiers immédiats pour lancer un gros projet." },
    { id: 'f25', r: 'Question de cours', q: "Intérêt d'un partenariat entreprise / association", a: "L'entreprise montre sa finalité sociétale ; l'association gagne des ressources financières et un soutien en communication." }
  ],
  qcm: [
    { q: "Le but d'une entreprise privée est…", c: "lucratif", d: ["non lucratif", "de satisfaire uniquement l'intérêt général", "de défendre des intérêts professionnels communs"], e: "Elle vend des biens et services marchands pour faire du profit." },
    { q: "La finalité principale d'une entreprise privée est…", c: "économique et financière", d: ["d'assurer des missions de service public", "de défendre une cause humanitaire sans faire de bénéfices", "de collecter des impôts"], e: "Réaliser des profits pour assurer sa pérennité." },
    { q: "Une entreprise qui améliore les conditions de travail de ses salariés poursuit une finalité…", c: "sociale", d: ["sociétale", "environnementale", "économique et financière"], e: "La finalité sociale concerne le bien-être des salariés." },
    { q: "Une entreprise qui finance un festival culturel poursuit une finalité…", c: "sociétale", d: ["sociale", "environnementale", "uniquement économique"], e: "Elle s'implique en faveur de la société (humanitaire, caritatif, culturel…)." },
    { q: "Réduire ses emballages plastiques relève d'une finalité…", c: "environnementale", d: ["sociale", "sociétale", "économique et financière"], e: "Elle prend en compte l'impact de son activité sur la planète." },
    { q: "Le sigle RSE signifie…", c: "responsabilité sociétale des entreprises", d: ["réglementation sociale de l'État", "recettes et subventions des entreprises publiques", "registre des sociétés étrangères"], e: "La démarche RSE regroupe les finalités sociale, sociétale et environnementale." },
    { q: "La finalité des organisations publiques est de…", c: "satisfaire l'intérêt général", d: ["réaliser le plus de profit possible", "satisfaire uniquement l'intérêt de leurs adhérents et donateurs", "défendre les salariés d'une profession"], e: "Elles assurent des missions de service public pour l'intérêt général." },
    { q: "Les organisations publiques proposent généralement…", c: "des services non marchands", d: ["des biens et services marchands vendus pour faire du profit", "uniquement des biens agricoles", "des produits de luxe"], e: "Services non marchands : leur but est non lucratif." },
    { q: "Une commune est une…", c: "administration publique locale", d: ["administration publique centrale", "administration de sécurité sociale", "organisation de la société civile"], e: "Régions, départements, communes : collectivités territoriales." },
    { q: "Un ministère est une…", c: "administration publique centrale", d: ["administration publique locale", "entreprise publique qui agit dans un cadre marchand", "fondation"], e: "Ministères et France Travail : administrations publiques centrales." },
    { q: "Un hôpital public fait partie des…", c: "administrations de sécurité sociale", d: ["administrations publiques locales", "organisations non gouvernementales", "entreprises privées du secteur tertiaire"], e: "Hôpitaux, régimes de sécurité sociale et de retraite complémentaire." },
    { q: "Une entreprise publique est une entreprise…", c: "détenue majoritairement par l'État", d: ["détenue par des donateurs pour une œuvre d'intérêt général", "sans aucun salarié", "qui appartient à un syndicat"], e: "L'État en détient la majorité." },
    { q: "Quelle entreprise publique agit dans un cadre marchand ?", c: "EDF", d: ["France Travail", "Un ministère", "Une commune"], e: "EDF, La Poste, la SNCF : entreprises publiques marchandes." },
    { q: "Les organisations de la société civile ont un but…", c: "non lucratif", d: ["lucratif", "de service public imposé par l'État", "de réaliser des profits pour leurs actionnaires"], e: "Leur finalité est humanitaire, culturelle, sociale, sportive, artistique…" },
    { q: "Les Restos du cœur sont…", c: "une association", d: ["un syndicat", "une entreprise publique", "une administration publique centrale"], e: "Des personnes volontaires réunies autour d'une cause." },
    { q: "La CGT est…", c: "un syndicat", d: ["une fondation", "une ONG", "une entreprise publique"], e: "Elle défend des intérêts professionnels communs." },
    { q: "Une fondation est créée par…", c: "des donateurs", d: ["l'État, pour gérer un service public", "des salariés qui défendent leur métier", "une collectivité territoriale"], e: "Des donateurs, pour accomplir une œuvre d'intérêt général (ex. : Institut Pasteur)." },
    { q: "Greenpeace est…", c: "une ONG", d: ["une entreprise privée", "une administration publique locale", "un syndicat de salariés"], e: "Organisation non gouvernementale d'intérêt public." },
    { q: "La nationalité d'une organisation dépend…", c: "du lieu de son siège social", d: ["de la nationalité de la majorité de ses clients", "de la langue parlée par ses salariés", "du pays où elle vend le plus"], e: "C'est le lieu du siège social qui compte." },
    { q: "Une exploitation agricole appartient au secteur…", c: "primaire", d: ["secondaire", "tertiaire", "public non marchand"], e: "Le primaire exploite les ressources naturelles." },
    { q: "Un constructeur automobile appartient au secteur…", c: "secondaire", d: ["primaire", "tertiaire", "primaire et tertiaire"], e: "Le secondaire transforme les matières premières (industrie)." },
    { q: "Une banque appartient au secteur…", c: "tertiaire", d: ["primaire", "secondaire", "primaire, car elle gère de l'argent"], e: "Le tertiaire regroupe les services marchands et non marchands." },
    { q: "Une entreprise de 45 salariés est une…", c: "PME", d: ["TPE", "ETI", "grande entreprise"], e: "PME : de 10 à 249 salariés." },
    { q: "Une entreprise de 1 200 salariés est une…", c: "ETI", d: ["PME", "TPE", "grande entreprise"], e: "ETI : de 250 à 4 999 salariés." },
    { q: "Une boulangerie de 4 salariés est une…", c: "TPE", d: ["PME", "ETI", "grande entreprise"], e: "TPE : moins de 10 salariés." },
    { q: "Les organisations publiques sont surtout financées par…", c: "les impôts et les cotisations", d: ["les bénéfices réalisés sur leurs ventes", "les dons et les legs de particuliers", "les apports des actionnaires"], e: "La fiscalité, plus une partie du prix payée par l'usager." },
    { q: "Une OSC qui vend des produits doit…", c: "réinvestir ses bénéfices", d: ["distribuer les bénéfices à ses adhérents", "reverser les bénéfices à l'État", "verser un salaire à tous les bénévoles"], e: "Les bénéfices des actions de vente sont réinvestis dans l'organisation." },
    { q: "Le statut juridique d'une organisation…", c: "fixe son cadre légal et ses obligations", d: ["indique uniquement le nombre de salariés", "dépend du pays où elle vend ses produits", "est le même pour toutes"], e: "Ces règles pèsent sur la façon dont elle fonctionne et dont elle peut grandir." },
    { q: "Un partenariat public-privé est un contrat…", c: "de longue durée entre une collectivité et une entreprise", d: ["ponctuel entre deux associations", "de travail entre un salarié et une entreprise publique, signé pour une durée indéterminée", "entre deux ministères"], e: "L'entreprise finance, construit ou gère un équipement public." },
    { q: "Pourquoi l'État a-t-il recours aux PPP ?", c: "Il manque de moyens financiers immédiats", d: ["Il lui est interdit de construire des équipements publics", "Les entreprises privées travaillent gratuitement", "Pour supprimer le service public"], e: "Les collectivités n'ont pas toujours les moyens immédiats pour un gros projet." },
    { q: "Dans le PPP de la LGV Tours–Bordeaux, LISEA est rémunérée par…", c: "les redevances liées au trafic", d: ["les impôts locaux des communes traversées", "les dons des voyageurs", "les cotisations de ses adhérents"], e: "Redevances versées par les sociétés dont les trains circulent sur la ligne." },
    { q: "En s'associant à une association, une entreprise met en avant sa finalité…", c: "sociétale", d: ["financière", "de service public", "uniquement économique"], e: "Elle s'implique en faveur de la société." }
  ],
  vf: [
    { s: "Une entreprise privée a un but lucratif.", v: true, e: "Elle cherche à faire du profit." },
    { s: "La seule finalité d'une entreprise privée est économique.", v: false, e: "Elle a aussi des finalités sociale, sociétale et environnementale (RSE)." },
    { s: "La finalité sociale concerne le bien-être des salariés.", v: true, e: "Par de bonnes conditions de travail." },
    { s: "La finalité sociétale concerne l'impact de l'activité sur la planète.", v: false, e: "C'est la finalité environnementale. Sociétale = actions humanitaires, caritatives, culturelles." },
    { s: "Les organisations publiques sont rattachées à l'État.", v: true, e: "Elles assurent des missions de service public." },
    { s: "Les organisations publiques cherchent à satisfaire l'intérêt de leurs seuls adhérents.", v: false, e: "Elles visent l'intérêt général." },
    { s: "France Travail est une administration publique centrale.", v: true, e: "Comme les ministères." },
    { s: "Les régions, départements et communes sont des collectivités territoriales.", v: true, e: "Ce sont des administrations publiques locales." },
    { s: "Toutes les entreprises publiques ont une activité non marchande.", v: false, e: "Certaines agissent dans un cadre marchand : EDF, La Poste, la SNCF." },
    { s: "Une entreprise publique est détenue majoritairement par l'État.", v: true, e: "C'est sa définition." },
    { s: "Les organisations de la société civile ont un but lucratif.", v: false, e: "Leur but est non lucratif." },
    { s: "Un syndicat défend des intérêts professionnels communs.", v: true, e: "Ex. : la CGT." },
    { s: "Une fondation est créée par l'État.", v: false, e: "Elle est créée par des donateurs." },
    { s: "Greenpeace est une ONG.", v: true, e: "Organisation non gouvernementale d'intérêt public." },
    { s: "La nationalité d'une organisation dépend du lieu de son siège social.", v: true, e: "C'est le critère retenu." },
    { s: "Le secteur secondaire regroupe les services.", v: false, e: "Les services forment le tertiaire ; le secondaire transforme les matières premières." },
    { s: "La pêche et les mines appartiennent au secteur primaire.", v: true, e: "Exploitation des ressources naturelles." },
    { s: "Une PME compte de 10 à 249 salariés.", v: true, e: "Moins de 10 : TPE ; 250 à 4 999 : ETI." },
    { s: "Une entreprise de 300 salariés est une grande entreprise.", v: false, e: "C'est une ETI (250 à 4 999 salariés)." },
    { s: "Une entreprise privée peut recevoir des subventions publiques.", v: true, e: "Le cours le précise : parfois, par le biais de subventions." },
    { s: "Les OSC peuvent organiser des ventes.", v: true, e: "À condition de réinvestir les bénéfices dans leur fonctionnement." },
    { s: "Selon la zone couverte par son activité, le champ d'action géographique d'une organisation est local, national ou international.", v: true, e: "On regarde jusqu'où va son activité : une ville, un pays ou plusieurs pays." },
    { s: "Un PPP est un contrat de courte durée.", v: false, e: "C'est un contrat de longue durée (50 ans pour la LGV Tours–Bordeaux)." },
    { s: "Dans un PPP, l'entreprise privée est payée sur plusieurs années.", v: true, e: "Sa rémunération est étalée dans le temps." }
  ]
});
