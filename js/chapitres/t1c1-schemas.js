/* Schémas du chapitre t1c1. Chaque chapitre peut avoir son fichier de schémas : SCHEMAS['id-du-chapitre'] = ch => 'html'. */
window.SCHEMAS = window.SCHEMAS || {};
window.SCHEMAS.t1c1 = ch => {
  const P = (x, c, y = 0) => `<g transform="translate(${x} ${y})"><circle cx="0" cy="24" r="10" fill="${c}"/><path d="M-16 74 Q-16 40 0 40 Q16 40 16 74Z" fill="${c}"/></g>`;
  const ground = '<path d="M6 75H154" stroke="currentColor" stroke-opacity=".25" stroke-width="2" stroke-linecap="round"/>';
  const arrow = '<svg viewBox="0 0 56 22" aria-hidden="true"><path d="M2 11H48M40 3l9 8-9 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const icons = [
    `${ground}${P(70, '#e8467f')}<circle cx="118" cy="30" r="15" fill="none" stroke="#e8467f" stroke-width="4"/><circle cx="118" cy="30" r="6" fill="#e8467f"/>`,
    `${ground}${P(36, '#e8467f')}${P(80, '#3b82f6')}${P(124, '#f08a24')}<circle cx="80" cy="6" r="5" fill="#1fae6a"/>`,
    `${ground}<path d="M36 52H124" stroke="#1fae6a" stroke-width="5" stroke-linecap="round"/>${P(36, '#e8467f')}${P(80, '#3b82f6')}${P(124, '#f08a24')}`,
    `${ground}<rect x="40" y="22" width="80" height="53" rx="4" fill="#8b5cf6"/><path d="M34 24L80 4L126 24Z" fill="#6d3fe0"/>${[52, 74, 96].map(x => `<rect x="${x}" y="32" width="12" height="11" rx="2" fill="#fff" opacity=".9"/><rect x="${x}" y="50" width="12" height="11" rx="2" fill="#fff" opacity=".9"/>`).join('')}<path d="M80 4V-8" stroke="currentColor" stroke-width="2"/>`
  ];
  const st = [
    ['#e8467f', 'Action individuelle', ['un seul individu, autonome', 'son propre objectif', 'ses propres intérêts']],
    ['#3b82f6', 'Action collective', ['plusieurs individus', 'un but commun', 'intérêts à aligner (parfois contradictoires)']],
    ['#1fae6a', 'Action collective organisée', ['plus de moyens', 'tâches réparties : gain de temps', 'spécialisation']],
    ['#8b5cf6', 'Organisation', ['cadre juridique', 'structure (organigramme)', 'ressources']]
  ];
  const lab = ['un objectif commun', "besoin d'efficacité", 'besoin de pérennité'];
  const route = st.map((s, i) => `<div class="st" style="--c:${s[0]}"><svg viewBox="0 -10 160 90" aria-hidden="true" style="color:var(--ink)">${icons[i]}</svg><h3>${s[1]}</h3><ul>${s[2].map(x => `<li>${x}</li>`).join('')}</ul></div>${i < 3 ? `<div class="arr a${i + 1}">${arrow}<span>${lab[i]}</span></div>` : ''}`).join('');
  const box = (x, y, w, t, c) => `<rect x="${x}" y="${y}" width="${w}" height="44" rx="12" fill="${c}" fill-opacity=".18" stroke="${c}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + 28}" text-anchor="middle" font-size="16" font-weight="700" fill="currentColor">${t}</text>`;
  const R = Object.fromEntries(ch.ressources.map(r => [r.n, r]));
  const rb = (r, inner = '') => `<div class="rb" style="--c:${r.c}"><b>${r.n}</b>${r.d}<small>Ex. : ${r.ex}</small>${inner}</div>`;
  return `
  <figure class="fig panel"><h2>De l'individu à l'organisation</h2><p class="sub" style="margin:0">Le chemin du chapitre en 4 étapes : chaque flèche dit pourquoi on passe à l'étape suivante.</p>
    <div class="route">${route}</div>
    <figcaption>À retenir : l'organisation naît d'une action collective qui veut durer (pérennité).</figcaption></figure>

  <figure class="fig panel"><h2>Le cadre juridique : avant, pendant et toute la vie</h2>
    <div class="cj">
      <div class="cjc" style="--c:#3b82f6"><h3>1. Avant la création</h3><ul><li>Rédiger les <b>statuts</b></li><li>Acte juridique <b>obligatoire</b> qui fixe les règles de fonctionnement</li></ul></div>
      <div class="cjc" style="--c:#8b5cf6"><h3>2. À la création</h3><ul><li><b>Immatriculation</b> au guichet unique de l'INPI</li><li>Inscription au <b>RCS</b> (registre du commerce et des sociétés) pour les entreprises</li></ul></div>
      <div class="cjc" style="--c:#1fae6a"><h3>3. Toute sa vie</h3><ul><li>Elle a des <b>droits</b> et des <b>obligations</b> propres</li><li>Reconnaissance légale</li></ul></div>
    </div>
    <div class="bal">
      <div class="ob"><b>Obligations</b><ul><li>comptables</li><li>fiscales</li><li>sociales…</li><li>sanctions si manquement</li></ul></div>
      <div class="eq" aria-label="en échange">⇄</div>
      <div class="co"><b>Contreparties</b><ul><li>protection juridique (pratiques déloyales, propriété intellectuelle)</li><li>crédibilité sur son marché</li><li>stabilité opérationnelle</li></ul></div>
    </div>
    <figcaption>Le cadre juridique est un échange : l'organisation respecte des obligations et reçoit en retour protection, crédibilité et stabilité.</figcaption></figure>

  <figure class="fig panel"><h2>Les 3 familles de formes juridiques</h2>
    <div class="cj">
      <div class="cjc" style="--c:#e8467f"><h3>Entreprises</h3><ul><li>SARL</li><li>SAS</li><li>SA…</li></ul></div>
      <div class="cjc" style="--c:#3b82f6"><h3>Organisations publiques</h3><ul><li>Établissements publics administratifs (EPA)</li><li>Communes…</li></ul></div>
      <div class="cjc" style="--c:#f08a24"><h3>Organisations de la société civile</h3><ul><li>Associations</li><li>Syndicats…</li></ul></div>
    </div></figure>

  <figure class="fig panel"><h2>La structure, vue par l'organigramme</h2>
    <div class="orga">
      <svg viewBox="0 0 460 210" role="img" aria-label="Exemple d'organigramme : une direction au-dessus de trois services">
        <path d="M230 58V96M85 96H375M85 96V140M230 96V140M375 96V140" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width="2.5"/>
        ${box(155, 14, 150, 'Direction', '#1fae6a')}${box(20, 140, 130, 'Production', '#3b82f6')}${box(165, 140, 130, 'Commercial', '#e8467f')}${box(310, 140, 130, 'Administratif', '#f08a24')}
      </svg>
      <ul class="roles"><li><b>Décider</b> : règles de prise de décision et distribution du pouvoir (chaînes d'autorité claires = pas de contradictions)</li><li><b>Répartir</b> les tâches et les responsabilités</li><li><b>Communiquer</b> : faire circuler l'information pour diriger, motiver, communiquer</li></ul>
    </div>
    <figcaption>Exemple d'organigramme (fictif). La structure est souvent hiérarchisée ; elle est définie par le management et par les actions de chaque membre.</figcaption></figure>

  <figure class="fig panel"><h2>Les ressources de l'organisation</h2><p class="sub" style="margin:0">Limitées et différentes selon l'organisation. Les ressources technologiques sont <b>à l'intérieur</b> des ressources immatérielles.</p>
    <div class="rbox">${rb(R['Humaines'])}${rb(R['Financières'])}${rb(R['Matérielles'])}${rb(R['Immatérielles'], rb(R['Technologiques']))}</div></figure>`;
};
