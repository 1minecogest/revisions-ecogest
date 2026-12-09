/* Fiches outils de l'onglet Méthodologie (communes à tous les chapitres).
   Une fiche : { id, titre, niv (texte libre), intro, etapes: [[titre, texte], …], astuce } */
window.METHODO = [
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
