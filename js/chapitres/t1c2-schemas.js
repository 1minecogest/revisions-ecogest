/* Schémas du chapitre t1c2 : la diversité des organisations. */
window.SCHEMAS = window.SCHEMAS || {};
window.SCHEMAS.t1c2 = () => {
  const fam = [
    ['#e8467f', 'Entreprises privées', [['But', 'lucratif'], ['Finalité', 'économique (profit) + sociale, sociétale, environnementale (RSE)'], ['Production', 'biens et services marchands'], ['Financement', 'privé : apports, emprunts, bénéfices (parfois subventions)'], ['Exemples', 'Renault, une boulangerie']]],
    ['#3b82f6', 'Organisations publiques', [['But', 'non lucratif (sauf entreprises publiques marchandes)'], ['Finalité', "intérêt général, missions de service public"], ['Production', 'services non marchands'], ['Financement', "public : impôts, cotisations + une partie payée par l'usager"], ['Exemples', 'ministères, communes, hôpitaux, EDF']]],
    ['#1fae6a', 'Société civile (OSC)', [['But', 'non lucratif'], ['Finalité', 'humanitaire, culturelle, sociale, sportive… pour les adhérents ou une population'], ['Production', 'services non marchands'], ['Financement', 'cotisations, subventions, dons et legs, ventes (bénéfices réinvestis)'], ['Exemples', 'Restos du cœur, CGT, Institut Pasteur, Greenpeace']]]
  ];
  const famHtml = fam.map(([c, t, rows]) => `<div class="cjc" style="--c:${c}"><h3>${t}</h3><dl class="fam">${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></div>`).join('');
  const tailles = [['TPE', '< 10', '#f6b6cc'], ['PME', '10 à 249', '#ee8fb1'], ['ETI', '250 à 4 999', '#e8679a'], ['GE', '5 000 et +', '#e0417a']];
  return `
  <figure class="fig panel"><h2>Les 3 grandes familles d'organisations</h2><p class="sub" style="margin:0">Compare-les ligne par ligne : le <b>but</b> et la <b>finalité</b> font la différence.</p>
    <div class="cj">${famHtml}</div>
    <figcaption>Piège : une entreprise publique comme EDF, La Poste ou la SNCF est publique mais agit dans un cadre marchand.</figcaption></figure>

  <figure class="fig panel"><h2>Les 4 catégories d'organisations publiques</h2>
    <div class="cj c4">
      <div class="cjc" style="--c:#3b82f6"><h3>Administrations centrales</h3><ul><li>Ministères</li><li>France Travail</li></ul></div>
      <div class="cjc" style="--c:#0bb3c9"><h3>Administrations locales</h3><ul><li>Collectivités territoriales : régions, départements, communes</li></ul></div>
      <div class="cjc" style="--c:#8b5cf6"><h3>Sécurité sociale</h3><ul><li>Hôpitaux</li><li>Régimes de sécurité sociale et de retraite complémentaire</li></ul></div>
      <div class="cjc" style="--c:#f08a24"><h3>Entreprises publiques</h3><ul><li>Détenues majoritairement par l'État</li><li>Parfois marchandes : EDF, La Poste, SNCF</li></ul></div>
    </div>
    <figcaption>Les trois premières ont une activité non marchande ; seules certaines entreprises publiques vendent sur un marché.</figcaption></figure>

  <figure class="fig panel"><h2>Les 3 secteurs d'activité</h2>
    <div class="cj">
      <div class="cjc" style="--c:#1fae6a"><h3>Primaire</h3><ul><li>Exploiter les <b>ressources naturelles</b></li><li>Agriculture, pêche, forêts, mines</li></ul></div>
      <div class="cjc" style="--c:#3b82f6"><h3>Secondaire</h3><ul><li><b>Transformer</b> les matières premières</li><li>Industrie, construction</li></ul></div>
      <div class="cjc" style="--c:#e8467f"><h3>Tertiaire</h3><ul><li><b>Services</b> marchands et non marchands</li><li>Commerce, banque, santé, éducation</li></ul></div>
    </div></figure>

  <figure class="fig panel"><h2>La taille : le nombre de salariés</h2>
    <div class="taille">${tailles.map(([t, n, c], i) => `<div style="--c:${c};--h:${40 + i * 22}px"><i></i><b>${t}</b><span>${n} salariés</span></div>`).join('')}</div>
    <figcaption>TPE : très petite entreprise · PME : petite et moyenne entreprise · ETI : entreprise de taille intermédiaire · GE : grande entreprise.</figcaption></figure>

  <figure class="fig panel"><h2>Le partenariat public-privé (PPP)</h2>
    <div class="bal">
      <div class="ob" style="background:light-dark(#e3eefe,#172843)"><b>Collectivité (public)</b><ul><li>manque de moyens financiers immédiats</li><li>confie un grand projet</li><li>rémunère sur plusieurs années</li></ul></div>
      <div class="eq" aria-label="contrat de longue durée">⇄</div>
      <div class="co"><b>Entreprise privée</b><ul><li><b>finance</b>, <b>construit</b> ou <b>gère</b> l'équipement ou le service public</li><li>reçoit une rémunération étalée dans le temps</li></ul></div>
    </div>
    <p class="ex"><b>Exemple : LGV Sud Europe Atlantique (Tours–Bordeaux).</b> PPP signé en 2011 pour 50 ans (jusqu'en 2061). LISEA, filiale de VINCI, a construit la ligne (7,7 milliards d'euros) et l'exploite. Elle est payée par les redevances des sociétés dont les trains y circulent.</p>
    <figcaption>Autre collaboration : une entreprise privée soutient une association (part des bénéfices reversée) pour montrer sa finalité sociétale.</figcaption></figure>`;
};
