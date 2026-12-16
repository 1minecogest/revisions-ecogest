/* Schémas du chapitre t1c3 : le management des organisations. */
window.SCHEMAS = window.SCHEMAS || {};
window.SCHEMAS.t1c3 = () => {
  const fonctions = [
    ['#e8467f', '1. Fixer les objectifs', 'Quels résultats, pour quand ?'],
    ['#3b82f6', '2. Organiser le travail', 'Comment produire et répartir les tâches ?'],
    ['#1fae6a', '3. Animer et mobiliser', 'Comment impliquer et motiver les équipes ?'],
    ['#f08a24', '4. Contrôler et évaluer', 'Les résultats sont-ils conformes aux objectifs ?']
  ];
  const cycle = fonctions.map(([c, t, d]) => `<div class="cjc" style="--c:${c}"><h3>${t}</h3><ul><li>${d}</li></ul></div>`).join('');
  const crit = [
    ['Qui décide ?', 'Les <b>dirigeants</b> (sommet de la hiérarchie)', "Le <b>personnel d'encadrement</b> (chef de service, contremaître…)"],
    ['Quelles ressources ?', '<b>Importantes</b> (financières, humaines, matérielles)', '<b>Moins importantes</b>'],
    ['Quel horizon ?', '<b>Long terme</b>, avec une prise de risque', '<b>Court terme</b> (parfois moyen terme)'],
    ['Quelle fréquence ?', '<b>Ponctuelle</b> (rare)', '<b>Fréquente</b> (souvent quotidienne)'],
    ['Retour en arrière ?', 'Souvent <b>irréversible</b>', '<b>Réversible</b>'],
    ['Rôle', 'Fixer le cap : <b>développement</b> et <b>pérennité</b>', '<b>Mettre en œuvre</b> la stratégie au quotidien']
  ];
  const tab = `<div class="mtab" style="--c:#e0417a;margin-top:12px"><table class="mex"><thead><tr><th>Question à se poser</th><th>Décision stratégique</th><th>Décision opérationnelle</th></tr></thead><tbody>${crit.map(([k, s, o]) => `<tr><th scope="row">${k}</th><td>${s}</td><td>${o}</td></tr>`).join('')}</tbody></table></div>`;
  return `
  <figure class="fig panel"><h2>Les 4 fonctions du management (Peter Drucker)</h2><p class="sub" style="margin:0">Une boucle : après le contrôle, le manager corrige et repart avec de nouveaux objectifs.</p>
    <div class="cj c4">${cycle}</div>
    <figcaption>Chaque fonction se traduit par des décisions, stratégiques ou opérationnelles.</figcaption></figure>

  <figure class="fig panel"><h2>Stratégique ou opérationnelle ? 5 questions pour trancher</h2>
    ${tab}
    <figcaption>Méthode : pour classer une décision, réponds aux questions ligne par ligne et justifie avec les éléments du texte.</figcaption></figure>

  <figure class="fig panel"><h2>Du cap à l'action : deux niveaux qui s'emboîtent</h2>
    <div class="bal">
      <div class="ob" style="background:light-dark(#efe7ff,#271c3f)"><b>Management stratégique</b><ul><li>les dirigeants fixent les grands objectifs</li><li>ex. : Le Coq sportif agrandit son usine de Romilly-sur-Seine pour les JO de Paris 2024</li></ul></div>
      <div class="eq" aria-label="mis en œuvre par">→</div>
      <div class="co"><b>Management opérationnel</b><ul><li>l'encadrement organise le quotidien</li><li>ex. : embaucher du personnel supplémentaire pour la production</li></ul></div>
    </div>
    <p class="ex"><b>Dans le public aussi : la baignade dans la Seine.</b> Ouvrir des sites de baignade après les JO est un choix stratégique de la Ville de Paris. Fermer un site pour la journée quand l'eau est polluée après la pluie, puis le rouvrir, est une décision opérationnelle.</p>
    <figcaption>Les décisions opérationnelles doivent toujours servir la stratégie et rester cohérentes avec elle.</figcaption></figure>

  <figure class="fig panel"><h2>Évaluer l'efficacité du management</h2>
    <div class="cj">
      <div class="cjc" style="--c:#3b82f6"><h3>1. Mesurer</h3><ul><li>Comparer les <b>résultats</b> obtenus aux <b>objectifs</b></li><li>Vérifier l'usage des <b>ressources</b></li></ul></div>
      <div class="cjc" style="--c:#8b5cf6"><h3>2. Écouter</h3><ul><li>Tenir compte des <b>parties prenantes</b> : actionnaires, clients, salariés, usagers, électeurs…</li><li>Éviter tensions et conflits</li></ul></div>
      <div class="cjc" style="--c:#1fae6a"><h3>3. Corriger</h3><ul><li>Prendre des <b>mesures correctives</b></li><li>Ajuster les décisions, voire les objectifs</li></ul></div>
    </div>
    <figcaption>Objectif : rendre l'organisation plus performante.</figcaption></figure>`;
};
