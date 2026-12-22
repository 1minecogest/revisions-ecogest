/* 1minecogest : moteur de l'application (onglets, flashcards, QCM, vrai/faux, carte mentale).
   Les contenus sont dans js/chapitres/*.js : on n'a pas besoin de modifier ce fichier pour ajouter un chapitre. */
{
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const PUB = window.CHAPITRES_PUBLIES, ouvert = c => !PUB || PUB.includes(c.id);
const PUBM = window.METHODES_PUBLIEES, ouvertM = f => !PUBM || PUBM.includes(f.id);
const FICHES = (window.METHODO || []).filter(f => window.APERCU || ouvertM(f)); // fiches méthode verrouillées : seulement dans l'aperçu privé
const CHS = (window.CHAPITRES || []).filter(c => window.APERCU || ouvert(c)); // chapitres verrouillés : seulement dans l'aperçu privé
let installEvt = null; // proposition d'installation (Android / Chrome)
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; if (tab === 'accueil') render(); });
const GEN = ['accueil', 'reviser', 'methode']; // onglets généraux (hors chapitre)
const TABS = { accueil: 'Accueil', reviser: 'Réviser', fiche: 'Récap de cours', visuel: 'Fiche de révision', schemas: 'Schémas', carte: 'Carte mentale', flash: 'Flashcards', qcm: 'QCM', vf: 'Vrai ou faux', methode: 'Méthodologie' };
const SECC = ['#e8467f', '#3b82f6', '#f08a24', '#1fae6a', '#8b5cf6'];
const CAT = window.CATALOGUE || [];
let picked = false, ch = CHS[0], tab = 'accueil', sel0 = { niv: (CAT[0] || {}).id, mat: null }, prog = {}, fs = null, qz = null, mmHide = false, mmOpen = {};
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
function loadCh(id) {
  ch = CHS.find(c => c.id === id) || CHS[0];
  if (!ch) return;
  sel0 = { niv: ch.niv, mat: ch.mat };
  prog = store.get('revstmg:' + ch.id) || {};
  prog.known = (prog.known || []).filter(id => ch.flash.some(f => f.id === id));
  fs = null; qz = null; mmOpen = {};
  store.set('revstmg:ch', ch.id);
}
const saveP = () => store.set('revstmg:' + ch.id, prog);

/* ---------- accueil : choix du niveau et de la matière ---------- */
const chOf = (niv, mat) => CHS.filter(c => c.niv === niv && c.mat === mat);
const pct = c => { const p = store.get('revstmg:' + c.id) || {}; const k = (p.known || []).filter(id => c.flash.some(f => f.id === id)).length; return Math.round(k / c.flash.length * 100); };
/* domaine (couleur) d'un chapitre, d'après le catalogue */
function domOf(c) {
  const D = window.DOMAINES || {}, n = CAT.find(x => x.id === c.niv), m = n && n.matieres.find(x => x.id === c.mat);
  const k = c.dom || (m && m.dom2 ? (/^D/.test(c.q || '') ? m.dom2 : m.dom) : m && m.dom);
  return D[k] || D.neutre;
}
function vAccueil() {
  const DM = window.DOMAINES || {}, fam = ['management', 'gestion', 'eco', 'droit'].filter(k => DM[k]);
  /* introduction présentée comme une fiche de révision : fond bristol, surligneur, flèches dessinées */
  const N2 = DM.neutre || { c: '#e50000', hl: '#ffb8b0', bg: '#fbf9f6', grid: '#ece5db' };
  const arrow = (k = 0) => `<svg class="iarr" viewBox="0 0 70 34" aria-hidden="true"><path d="${['M4 22 C18 6 38 30 60 15', 'M4 14 C20 30 40 4 60 18', 'M4 20 C22 10 34 26 60 16'][k % 3]}"/><path d="${['M50 9 L61 15 L51 23', 'M50 11 L61 18 L50 25', 'M50 9 L61 16 L51 24'][k % 3]}"/></svg>`;
  const EQ = window.EQUIPE;
  const etapes = [
    ['Choisis ton niveau', 'dans l\'onglet <b>Réviser</b>, de la 1re STMG aux études sup'],
    ['Choisis ta matière', 'et découvre son <span class="hl">programme officiel</span>'],
    ['Révise les notions', '<b>récap de cours</b>, <span class="hl">fiche de révision</span>, schémas, carte mentale'],
    ['Entraîne-toi', '<span class="hl">flashcards</span>, <b>QCM</b>, <b>vrai ou faux</b> et tes erreurs à refaire']];
  const intro = `<section class="ifiche" style="--fc:${N2.c};--fh:${N2.hl};--fbg:${N2.bg};--fg:${N2.grid}">
    <div class="ihero"><div><span class="itag">Présentation</span>
      <h2><span class="hl">Bienvenue sur 1minecogest&nbsp;!</span></h2>
      <p class="ilead">Ton espace pour réviser les <span class="hl">disciplines rattachées à l'économie-gestion</span>. Tout suit les <b>programmes officiels</b>.</p>
      <a class="icta" href="#reviser" data-go="reviser">Commencer à réviser →</a>
      <ul class="iaud" aria-label="Pour qui ?"><li>Pré-bac STMG</li><li class="soon">BTS</li><li class="soon">DCG</li><li class="soon">DSCG</li></ul></div>
      ${window.LOGO ? `<div class="ilogo" role="img" aria-label="Une minute d'écogest"><i style="-webkit-mask-image:url(${LOGO.trait});mask-image:url(${LOGO.trait})"></i><img src="${LOGO.texte}" alt=""></div>` : ''}</div>
    <h3 class="isec">Comment ça marche&nbsp;?</h3>
    <div class="iflow">${etapes.map(([t, d], i) => `${i ? arrow(i) : ''}<${i < 2 ? 'a href="#reviser" data-go="reviser"' : 'div'} class="istep"><b class="inum">${i + 1}</b><h4>${t}</h4><p>${d}</p></${i < 2 ? 'a' : 'div'}>`).join('')}</div>
    <div class="imethod">${arrow(2)}<a class="istep inote2" href="#methode" data-go="methode"><h4>Besoin d'aide pour rédiger&nbsp;?</h4><p>Les <span class="hl">fiches outils</span> de la <b>Méthodologie</b> : répondre à une question, verbes de consigne, analyse de document… →</p></a></div>
    ${EQ ? `<h3 class="isec">Qui sommes-nous&nbsp;?</h3>
    <div class="iteam"><div class="iduo">${EQ.membres.map((m, i) => { const d = DM[m.dom] || N2; return `<div class="iperso" style="--pc:${d.c};--pon:${d.on || '#fff'}"><span class="iav">${esc(m.prenom[0])}</span><div><b>${esc(m.prenom)}</b><small>${esc(m.role)}</small></div></div>`; }).join('<span class="iand">&amp;</span>')}
      <p class="ilieu">📍 ${esc(EQ.lieu)}</p></div>${arrow(1)}
      <div class="ipostit"><b>Notre mission</b><p>${esc(EQ.mission)}</p></div></div>` : ''}
    <div class="ileg-wrap"><ul class="ileg">${fam.map(k => `<li style="--c:${DM[k].c}"><i></i>${esc(DM[k].nom)}</li>`).join('')}<li style="--c:${DM.neutre ? DM.neutre.ui : '#9a7b55'}"><i></i>Méthodologie</li></ul>
      <p class="inote">Ta progression reste sur ton appareil : pas de compte, rien n'est envoyé.</p></div>
  </section>`;
  /* installer le site sur son téléphone (raccourci sur l'écran d'accueil) */
  const install = `<section class="ifiche iinst" style="--fc:${N2.c};--fh:${N2.hl};--fbg:${N2.bg};--fg:${N2.grid}">
    <h3 class="isec" style="margin-top:0">Mets 1minecogest sur ton téléphone&nbsp;!</h3>
    <p class="ilead">Ajoute le site sur ton <span class="hl">écran d'accueil</span> : il s'ouvre comme une appli, en un clic, sans rien télécharger sur un store.</p>
    ${installEvt ? '<button class="icta" data-act="install">Installer l’appli</button>' : ''}
    <div class="iosand">
      <div class="istep"><h4>Sur iPhone (Safari)</h4><ol><li>Ouvre le site dans <b>Safari</b>.</li><li>Touche le bouton <b>Partager</b> <span class="ico">⬆︎</span> en bas de l'écran.</li><li>Choisis <span class="hl">Sur l'écran d'accueil</span>, puis <b>Ajouter</b>.</li></ol></div>
      <div class="istep"><h4>Sur Android (Chrome)</h4><ol><li>Ouvre le site dans <b>Chrome</b>.</li><li>Touche le menu <b>⋮</b> en haut à droite.</li><li>Choisis <span class="hl">Ajouter à l'écran d'accueil</span> ou <b>Installer l'appli</b>.</li></ol></div>
    </div>
    <p class="inote">L'icône 1minecogest apparaît alors à côté de tes autres applis.</p>
  </section>`;
  return intro + install;
}

function vReviser() {
  const N = CAT.find(n => n.id === sel0.niv && !n.avenir) || CAT.find(n => !n.avenir);
  const PR = window.PROGRAMMES || {}, nq = id => (PR[N.id + '/' + id] || []).reduce((t, th) => t + th.q.length, 0);
  const mats = N.matieres.map(m => { const n = chOf(N.id, m.id).length, q = nq(m.id); return `<button class="mat${sel0.mat === m.id ? ' on' : ''}" style="--c:${m.c}${m.ct ? ';--ct:' + m.ct : ''}${m.on ? ';--on:' + m.on : ''}" data-act="mat" data-id="${esc(m.id)}" aria-pressed="${sel0.mat === m.id}"><i${m.c2 ? ` style="background:linear-gradient(135deg,${m.c} 50%,${m.c2} 50%)"` : ''}>${esc(m.ico)}</i><span>${m.sous ? `<small class="msous">${esc(m.sous)}</small>` : ''}<b>${esc(m.nom)}</b><small>${n ? n + ' chapitre' + (n > 1 ? 's' : '') + ' prêt' + (n > 1 ? 's' : '') : 'Chapitres à venir'}${q ? ' · ' + q + ' questions au programme' : ''}</small></span></button>`; }).join('');
  const M = N.matieres.find(m => m.id === sel0.mat), L = M ? chOf(N.id, M.id) : [];
  const card = c => { const p = pct(c); return `<button class="chc" data-act="chap" data-id="${esc(c.id)}"><small>${esc(c.court || c.theme)}${ouvert(c) ? '' : ' · 🔒 verrouillé sur le site'}</small><b>${esc(c.titre)}</b><span class="kmeter"><i style="width:${p}%"></i></span><small>${p} % des flashcards maîtrisées</small></button>`; };
  let chs = `<p class="sub hint">Choisis une matière pour voir son programme et ses chapitres.</p>`;
  if (M) {
    const plan = PR[N.id + '/' + M.id] || [], seen = new Set();
    const DM = window.DOMAINES || {}, thd = th => M.dom2 && /^Droit/.test(th.t) ? DM[M.dom2] : DM[M.dom], thc = th => `--c:${thd(th).c};--ct:${thd(th).txt || thd(th).c};--on:${thd(th).on || '#fff'}`;
    const themes = plan.map(th => `<div class="pth" style="${thc(th)}"><h3>${esc(th.t)}</h3><ol class="pq">${th.q.map(([k, t]) => {
      const cs = L.filter(c => c.q === k); cs.forEach(c => seen.add(c.id));
      return `<li class="${cs.length ? 'ok' : 'soon'}"><span class="pn">${esc(k.replace(/^[DE]/, ''))}</span><div><p>${esc(t)}</p>${cs.length ? `<div class="chg">${cs.map(card).join('')}</div>` : `<em>à venir</em>`}</div></li>`; }).join('')}</ol></div>`).join('');
    const rest = L.filter(c => !seen.has(c.id));
    chs = `<section class="chl" style="--c:${M.c}${M.ct ? ';--ct:' + M.ct : ''}${M.on ? ';--on:' + M.on : ''}"><h2>${esc(M.nom)} · ${esc(N.nom)}</h2>${plan.length ? `<p class="sub">Le programme officiel, question par question. Clique sur un chapitre prêt pour réviser.</p>${themes}` : ''}${rest.length ? `<div class="pth"><h3>${plan.length ? 'Autres chapitres' : 'Chapitres'}</h3><div class="chg">${rest.map(card).join('')}</div></div>` : ''}</section>`;
  }
  return `<section class="home"><h2>Que veux-tu réviser ?</h2>
    <div class="niv" role="group" aria-label="Niveau">${CAT.map(n => n.avenir ? `<button class="soon" disabled>${esc(n.nom)}<span>à venir !</span></button>` : `<button class="${n.id === N.id ? 'on' : ''}" data-act="niv" data-id="${esc(n.id)}" aria-pressed="${n.id === N.id}">${esc(n.nom)}</button>`).join('')}</div>
    <div class="mats">${mats}</div>${chs}</section>`;
}


/* ---------- méthodologie : fiches outils (onglets repliables) ---------- */
const mOpen = {}, mSub = {};
const MSUB = { synth: 'Fiche synthétique', detail: 'Méthode détaillée', exemple: 'Exemple corrigé' };
/* une fiche méthode vue comme un « chapitre » pour le dessin de la fiche synthétique */
function mChap(f) { return { id: 'm-' + f.id, methode: true, titre: f.titre, matiere: 'Méthodologie', visuel: f.visuel }; }
function vMethode() {
  const F = FICHES;
  if (!F.length) return `<div class="empty"><h2>Les fiches méthode arrivent bientôt</h2></div>`;
  return `<p class="sub" style="margin:0 0 14px">Les méthodes pour réussir les exercices. Ouvre une fiche pour voir sa version synthétique ou détaillée.</p>
  <div class="macc">${F.map(f => {
    const open = !!mOpen[f.id], sub = mSub[f.id] || 'synth';
    const subs = Object.keys(MSUB).filter(k => k === 'synth' ? f.visuel : k === 'exemple' ? f.exemple : true);
    const body = sub === 'synth' ? VISUEL.view(mChap(f), 'mv-' + f.id + '-')
      : sub === 'exemple' ? mExemple(f)
      : `<p>${esc(f.intro)}</p><ol class="mst">${f.etapes.map(([t, d]) => `<li><b>${esc(t)}</b><span>${esc(d)}</span></li>`).join('')}</ol>${mTableau(f)}${f.astuce ? `<p class="mtip"><b>Astuce</b>${esc(f.astuce)}</p>` : ''}`;
    return `<article class="panel mf${open ? ' open' : ''}" id="m-${esc(f.id)}" style="--c:${f.c}">
      <button class="mhead" data-act="mopen" data-id="${esc(f.id)}" aria-expanded="${open}"><span><span class="tag" style="--c:${f.c}">${esc(f.niv)}</span><b>${esc(f.titre)}</b>${f.resume ? `<small>${esc(f.resume)}</small>` : ''}</span><i aria-hidden="true">${open ? '−' : '+'}</i></button>
      ${open ? `<div class="seg msub" role="tablist">${subs.map(k => `<button role="tab" class="${k === sub ? 'on' : ''}" aria-selected="${k === sub}" data-act="msub" data-id="${esc(f.id)}" data-sub="${k}">${MSUB[k]}</button>`).join('')}</div><div class="mbody">${body}</div>` : ''}</article>`;
  }).join('')}</div>`;
}
function drawMethode() {
  FICHES.forEach(f => { if (mOpen[f.id] && (mSub[f.id] || 'synth') === 'synth' && f.visuel) VISUEL.draw(mChap(f), (window.DOMAINES || {}).neutre, 'mv-' + f.id + '-'); });
}
/* grille de caractérisation (cellules fusionnables) */
function mTableau(f) {
  const T = f.tableau; if (!T) return '';
  const cell = x => Array.isArray(x) ? `<td colspan="${x[1]}">${esc(x[0])}</td>` : `<td>${esc(x)}</td>`;
  return `<h3 class="mh">${esc(T.titre)}</h3><div class="mtab"><table>
    <thead><tr>${T.groupes.map(([t, n]) => n > 1 ? `<th colspan="${n}">${esc(t)}</th>` : `<th rowspan="2">${esc(t)}</th>`).join('')}</tr>
    <tr>${T.sous.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${T.lignes.map(([k, aide, v]) => `<tr><th scope="row">${esc(k)}${aide ? `<small>${esc(aide)}</small>` : ''}</th>${v.map(cell).join('')}</tr>`).join('')}</tbody></table></div>`;
}
function mExemple(f) {
  const E = f.exemple; if (!E) return '';
  return `<h3 class="mh" style="margin-top:0">${esc(E.titre)}</h3><blockquote class="mdoc">${esc(E.doc)}</blockquote>
    <div class="mtab"><table class="mex"><thead><tr><th>Critère</th><th>Réponse justifiée</th></tr></thead><tbody>${E.lignes.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>`;
}

/* ---------- récap de cours ---------- */
function kpis() {
  const n = ch.flash.length, k = prog.known.length;
  const K = (go, c, big, lbl, pct) => `<button class="kpi" style="--k:${c}" data-go="${go}"><b>${big}</b><span>${lbl}</span>${pct != null ? `<span class="kmeter"><i style="width:${pct}%"></i></span>` : ''}</button>`;
  const sc = (b, t) => b ? `${b.s}/${b.n}` : '–';
  return K('flash', '#f07b13', `${k}/${n}`, 'flashcards maîtrisées', Math.round(k / n * 100))
    + K('qcm', '#e91e7a', sc(prog.qBest), prog.qBest ? 'meilleur score au QCM' : `QCM : ${ch.qcm.length} questions`, prog.qBest ? Math.round(prog.qBest.s / prog.qBest.n * 100) : null)
    + K('vf', '#0a9fb5', sc(prog.vBest), prog.vBest ? 'meilleur score en vrai/faux' : `Vrai/faux : ${ch.vf.length} affirmations`, prog.vBest ? Math.round(prog.vBest.s / prog.vBest.n * 100) : null)
    + K('carte', '#12a061', '5', 'branches dans la carte mentale', null);
}
function vFiche() {
  const secs = ch.sections.map((s, i) => `<section class="panel sec" style="--k:${SECC[i % SECC.length]}"><h2><em>${esc(s.n)}.</em> ${esc(s.t)}</h2>
    ${s.parts.map(p => `<div class="part">${p.t ? `<h3>${esc(p.t)}</h3>` : ''}${p.html}</div>`).join('')}
    ${i === ch.sections.length - 1 && ch.ressources ? `<div class="res">${ch.ressources.map(r => `<div class="resr" style="--c:${r.c}"><b>${esc(r.n)}</b><div>${esc(r.d)}<small>Ex. : ${esc(r.ex)}</small></div></div>`).join('')}</div>` : ''}
  </section>`).join('');
  return `<div class="cols"><div>${secs}</div><aside class="stackv">
    <section class="panel tint"><h2>L'essentiel en ${ch.essentiel.length} phrases</h2><ol class="ess">${ch.essentiel.map(e => `<li><span>${esc(e)}</span></li>`).join('')}</ol></section>
    <section class="panel"><h2>Vocabulaire</h2><dl class="voc">${ch.vocab.map(v => `<div><dt>${esc(v.m)}</dt><dd>${esc(v.d)}</dd></div>`).join('')}</dl></section>
    <section class="panel"><h2>Capacité et notions</h2><p style="margin-top:0"><b>Capacité :</b> ${esc(ch.capacite)}</p><div class="chips">${ch.notions.map(n => `<span class="tag">${esc(n)}</span>`).join('')}</div></section>
  </aside></div>`;
}

/* ---------- schémas ---------- */
function vSchemas() {
  const f = (window.SCHEMAS || {})[ch.id];
  return f ? f(ch) : `<div class="empty"><h2>Pas encore de schéma pour ce chapitre</h2></div>`;
}

/* ---------- carte mentale ---------- */
function vCarte() {
  return `<div class="mmbar"><p class="sub" style="margin:0;max-width:60ch">${mmHide ? 'Mode révision : récite chaque branche dans ta tête, puis touche son titre pour vérifier.' : 'Toute la leçon sur une page. Passe en mode révision pour cacher les détails et t’interroger.'}</p>
    <div class="seg"><button class="${mmHide ? '' : 'on'}" data-act="mmmode" data-id="0">Tout afficher</button><button class="${mmHide ? 'on' : ''}" data-act="mmmode" data-id="1">Mode révision</button></div></div>
    <div class="mm" id="mm"><svg class="mml" id="mml" aria-hidden="true"></svg><div class="mms"></div><div class="mmc" id="mmc">${ch.carte.centre.map(esc).join('<br>')}</div><div class="mms"></div></div>`;
}
/* place les branches en alternance gauche / droite, puis trace les liens */
function buildCarte() {
  const mm = $('#mm'); if (!mm) return;
  const C = ch.carte, sides = mm.querySelectorAll('.mms');
  const html = (b, i) => {
    const shown = !mmHide || mmOpen[i];
    return `<div class="mmb" style="--c:${b.c}" data-b="${i}"><button class="mmh" data-act="mmt" data-id="${i}" aria-expanded="${shown}">${esc(b.t)}</button>
      ${shown ? `<ul class="mmk">${b.f.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : `<span class="mmq">${b.f.length} idées à retrouver</span>`}</div>`;
  };
  sides[0].innerHTML = C.branches.map((b, i) => i % 2 === 0 ? html(b, i) : '').join('');
  sides[1].innerHTML = C.branches.map((b, i) => i % 2 === 1 ? html(b, i) : '').join('');
  drawLinks();
}
function drawLinks() {
  const mm = $('#mm'), svg = $('#mml'); if (!mm || !svg) return;
  const R = mm.getBoundingClientRect(), c = $('#mmc').getBoundingClientRect();
  if (getComputedStyle(mm).gridTemplateColumns.split(' ').length < 3) { svg.innerHTML = ''; return; }
  svg.setAttribute('viewBox', `0 0 ${R.width} ${R.height}`);
  const cy = c.top + c.height / 2 - R.top;
  svg.innerHTML = [...mm.querySelectorAll('.mmh')].map(h => {
    const r = h.getBoundingClientRect(), left = r.right < c.left;
    const x1 = (left ? c.left : c.right) - R.left, x2 = (left ? r.right : r.left) - R.left, y2 = r.top + r.height / 2 - R.top, mx = (x1 + x2) / 2;
    const col = h.parentElement.style.getPropertyValue('--c');
    return `<path d="M${x1} ${cy} C${mx} ${cy} ${mx} ${y2} ${x2} ${y2}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round"/>`;
  }).join('');
}

/* ---------- flashcards ---------- */
function deck() {
  const ids = ch.flash.map(f => f.id).filter(id => fs.filter === 'all' || !prog.known.includes(id));
  return fs.shuffled ? fs.order.filter(id => ids.includes(id)) : ids;
}
function vFlash() {
  if (!fs) fs = { i: 0, flip: false, filter: 'all', shuffled: false, order: ch.flash.map(f => f.id) };
  const d = deck(), n = ch.flash.length, k = prog.known.length;
  if (fs.i >= d.length) fs.i = 0;
  const top = `<div class="fcbar"><div class="seg"><button class="${fs.filter === 'all' ? 'on' : ''}" data-act="ffilter" data-id="all">Toutes (${n})</button><button class="${fs.filter === 'todo' ? 'on' : ''}" data-act="ffilter" data-id="todo">À revoir (${n - k})</button></div>
    <div class="row"><button class="ghost" data-act="fshuf">${fs.shuffled ? 'Ordre du cours' : 'Mélanger'}</button>${k ? `<button class="ghost" data-act="freset">Remettre à zéro</button>` : ''}</div></div>
    <div class="meter" title="${k} cartes maîtrisées sur ${n}"><i style="width:${k / n * 100}%"></i></div><p class="sub" style="margin:-6px 0 0">${k} / ${n} cartes maîtrisées</p>`;
  if (!d.length) return `<div class="fc">${top}<div class="empty"><h2>Bravo, tout est maîtrisé !</h2><p>Repasse sur « Toutes » pour un dernier tour, ou teste-toi avec le QCM.</p><button data-go="qcm">Faire le QCM</button></div></div>`;
  const c = ch.flash.find(f => f.id === d[fs.i]), known = prog.known.includes(c.id);
  return `<div class="fc">${top}
    <button class="card${fs.flip ? ' flip' : ''}" id="card" data-act="flip" aria-label="Retourner la carte"><div class="inner">
      <div class="face fr"><small>${esc(c.r)} · ${fs.i + 1} / ${d.length}${known ? ' · maîtrisée ✓' : ''}</small><div class="q">${esc(c.q)}</div><small>Touche la carte (ou Espace) pour voir la réponse</small></div>
      <div class="face bk"><small>${esc(c.q)}</small><div class="a">${esc(c.a)}</div><small>Tu la savais ?</small></div>
    </div></button>
    <div class="fcbtn"><button class="ghost" data-act="fprev" aria-label="Carte précédente">←</button><button class="ko" data-act="fko">À revoir</button><button class="ok" data-act="fok">Je sais ✓</button><button class="ghost" data-act="fnext" aria-label="Carte suivante">→</button></div>
  </div>`;
}
function fMove(dir) { const d = deck(); fs.flip = false; fs.i = d.length ? (fs.i + dir + d.length) % d.length : 0; }

/* ---------- QCM et vrai/faux ---------- */
function startQuiz(kind, n) {
  const bank = kind === 'qcm' ? ch.qcm : ch.vf;
  const items = shuffle(bank).slice(0, n).map(x => kind === 'qcm'
    ? { q: x.q, e: x.e, opts: shuffle([{ t: x.c, ok: true }, ...x.d.map(t => ({ t, ok: false }))]) }
    : { q: x.s, e: x.e, opts: [{ t: 'Vrai', ok: x.v }, { t: 'Faux', ok: !x.v }] });
  qz = { kind, items, i: 0, ans: items.map(() => null), done: false };
}
function vQuizStart(kind) {
  const bank = kind === 'qcm' ? ch.qcm : ch.vf, best = kind === 'qcm' ? prog.qBest : prog.vBest, last = kind === 'qcm' ? prog.qLast : prog.vLast;
  return `<div class="qz"><section class="qcard"><h2>${kind === 'qcm' ? 'QCM : une seule bonne réponse' : 'Vrai ou faux ?'}</h2>
    <p>${kind === 'qcm' ? `${bank.length} questions sur le chapitre. Une seule réponse est juste : lis attentivement chaque proposition avant de choisir.` : `${bank.length} affirmations sur le chapitre. Après chaque réponse, la correction t'explique pourquoi.`}</p>
    ${best ? `<p class="sub">Meilleur score : <b>${best.s}/${best.n}</b>${last ? ` · dernière partie : ${last.s}/${last.n}` : ''}</p>` : ''}
    <div class="row"><button data-act="qstart" data-id="${kind}" data-n="10">10 questions</button><button class="ghost" data-act="qstart" data-id="${kind}" data-n="${bank.length}">Tout le chapitre (${bank.length})</button></div></section></div>`;
}
function vQuiz(kind) {
  if (!qz || qz.kind !== kind) return vQuizStart(kind);
  const dots = `<div class="dots" aria-hidden="true">${qz.items.map((it, j) => { const a = qz.ans[j]; return `<i class="${a == null ? (j === qz.i && !qz.done ? 'cur' : '') : it.opts[a].ok ? 'ok' : 'ko'}"></i>`; }).join('')}</div>`;
  if (qz.done) return vResult(dots);
  const it = qz.items[qz.i], a = qz.ans[qz.i], L = 'ABCD';
  const opts = it.opts.map((o, j) => {
    const cls = a == null ? '' : o.ok ? ' good' : j === a ? ' bad' : ' dim';
    const mk = a == null ? '' : o.ok ? '✓' : j === a ? '✗' : '';
    return kind === 'vf'
      ? `<button class="opt${cls}" data-act="qans" data-id="${j}" ${a != null ? 'disabled' : ''}>${esc(o.t)} ${mk}</button>`
      : `<button class="opt${cls}" data-act="qans" data-id="${j}" ${a != null ? 'disabled' : ''}><i>${L[j]}</i><span>${esc(o.t)}</span><span class="mk">${mk}</span></button>`;
  }).join('');
  const good = a != null && it.opts[a].ok;
  const fb = a == null ? '' : `<div class="fb ${good ? 'ok' : 'ko'}" role="status"><b>${good ? 'Bonne réponse !' : kind === 'vf' ? `Non : c'est ${it.opts.find(o => o.ok).t.toLowerCase()}` : 'Pas tout à fait'}</b>${esc(it.e)}</div>`;
  return `<div class="qz">${dots}<section class="qcard"><span class="sub">Question ${qz.i + 1} / ${qz.items.length}</span>
    <div class="qq">${esc(it.q)}</div><div class="${kind === 'vf' ? 'vfb' : 'opts'}">${opts}</div>${fb}
    <div class="qnav"><button class="ghost" data-act="qquit">Arrêter</button>${a != null ? `<button data-act="qnext" id="qnext">${qz.i + 1 < qz.items.length ? 'Question suivante →' : 'Voir mon score'}</button>` : `<span class="sub">${kind === 'qcm' ? 'Touches A à D' : 'Touches V ou F'}</span>`}</div></section></div>`;
}
function vResult(dots) {
  const n = qz.items.length, s = qz.items.filter((it, j) => it.opts[qz.ans[j]].ok).length, p = s / n, C = 2 * Math.PI * 62;
  const msg = p === 1 ? 'Parfait, chapitre maîtrisé !' : p >= .8 ? 'Très bien, encore un petit effort.' : p >= .5 ? 'C’est en bonne voie : relis les erreurs ci-dessous.' : 'Repasse par la fiche et les flashcards, puis retente.';
  const errs = qz.items.map((it, j) => ({ it, a: qz.ans[j] })).filter(x => !x.it.opts[x.a].ok);
  return `<div class="qz">${dots}<section class="qcard"><div class="score">
    <svg class="ring" viewBox="0 0 150 150" role="img" aria-label="Score ${s} sur ${n}"><circle cx="75" cy="75" r="62" fill="none" stroke="color-mix(in srgb,var(--t) 15%,var(--paper))" stroke-width="14"/><circle cx="75" cy="75" r="62" fill="none" stroke="${p >= .5 ? '#1fae6a' : 'var(--red)'}" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C * p} ${C}" transform="rotate(-90 75 75)"/><text x="75" y="86" text-anchor="middle" font-size="34" font-weight="700">${s}/${n}</text></svg>
    <div><h2>${msg}</h2><div class="row"><button data-act="qstart" data-id="${qz.kind}" data-n="${n}">Rejouer</button>${errs.length ? `<button class="ghost" data-act="qredo">Refaire mes ${errs.length} erreur${errs.length > 1 ? 's' : ''}</button>` : ''}<button class="ghost" data-act="qquit">Changer de mode</button></div></div></div>
    ${errs.length ? `<h3 style="margin:18px 0 8px">À retenir</h3><ul class="errs">${errs.map(x => `<li><b>${esc(x.it.q)}</b><small>Ta réponse : ${esc(x.it.opts[x.a].t)}</small>Bonne réponse : <b>${esc(x.it.opts.find(o => o.ok).t)}</b>. ${esc(x.it.e)}</li>`).join('')}</ul>` : ''}
  </section></div>`;
}
function answer(j) {
  if (!qz || qz.done || qz.ans[qz.i] != null || !qz.items[qz.i].opts[j]) return;
  qz.ans[qz.i] = j; render(); const b = $('#qnext'); if (b) b.focus({ preventScroll: true });
}
function next() {
  if (!qz || qz.ans[qz.i] == null) return;
  if (qz.i + 1 < qz.items.length) { qz.i++; render(); return; }
  qz.done = true;
  const n = qz.items.length, s = qz.items.filter((it, j) => it.opts[qz.ans[j]].ok).length, k = qz.kind === 'qcm' ? 'q' : 'v';
  prog[k + 'Last'] = { s, n };
  const b = prog[k + 'Best']; if (!b || s / n > b.s / b.n || (s / n === b.s / b.n && n > b.n)) prog[k + 'Best'] = { s, n };
  saveP(); render();
}

/* ---------- rendu et navigation ---------- */
function render() {
  document.body.dataset.tab = tab;
  document.title = '1minecogest · ' + TABS[tab];
  $('#screenTitle').textContent = TABS[tab];
  $('#chapSub').textContent = tab === 'accueil' || tab === 'methode' || tab === 'reviser' ? '1minecogest' : ch.matiere + ' · ' + ch.court;
  fillSel();
  $('#tools').hidden = !picked; document.body.classList.toggle('nopick', !picked);
  $('#chLab').innerHTML = ch ? `<small>${esc(ch.matiere)}</small><b>${esc(ch.titre)}</b>` : '';
  document.querySelectorAll('.tabs a').forEach(a => { const on = a.dataset.tab === tab; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const band = $('#band'); band.hidden = tab !== 'fiche';
  if (tab === 'fiche') { $('#bandTheme').textContent = ch.matiere + ' · ' + ch.theme; $('#bandTitle').textContent = ch.titre; $('#bandIntro').textContent = ch.intro; $('#kpis').innerHTML = kpis(); }
  $('#view').innerHTML = tab === 'accueil' ? vAccueil() : tab === 'reviser' ? vReviser() : tab === 'methode' ? vMethode() : tab === 'fiche' ? vFiche() : tab === 'schemas' ? vSchemas() : tab === 'visuel' ? VISUEL.view(ch) : tab === 'carte' ? vCarte() : tab === 'flash' ? vFlash() : vQuiz(tab);
  if (tab === 'carte') buildCarte();
  if (tab === 'visuel') VISUEL.draw(ch, domOf(ch));
  if (tab === 'methode') drawMethode();
}
function go(t) { if (!TABS[t]) t = 'accueil'; if (!ch && !GEN.includes(t)) t = 'reviser'; if (!GEN.includes(t)) picked = true; if (t !== tab) { tab = t; if (location.hash !== '#' + t) history.replaceState(null, '', '#' + t); render(); window.scrollTo(0, 0); } }

document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) { go(g.dataset.go); return; }
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act, id = b.dataset.id;
  if (a === 'flip') { fs.flip = !fs.flip; $('#card').classList.toggle('flip', fs.flip); return; }
  if (a === 'fnext') fMove(1);
  else if (a === 'fprev') fMove(-1);
  else if (a === 'fok' || a === 'fko') {
    const d = deck(), cid = d[fs.i];
    prog.known = prog.known.filter(x => x !== cid); if (a === 'fok') prog.known.push(cid); saveP();
    const nd = deck(); fs.flip = false;
    if (fs.filter === 'todo' && a === 'fok') { if (fs.i >= nd.length) fs.i = 0; } else fs.i = nd.length ? (fs.i + 1) % nd.length : 0;
  }
  else if (a === 'ffilter') { fs.filter = id; fs.i = 0; fs.flip = false; }
  else if (a === 'fshuf') { fs.shuffled = !fs.shuffled; fs.order = shuffle(ch.flash.map(f => f.id)); fs.i = 0; fs.flip = false; }
  else if (a === 'freset') { prog.known = []; saveP(); fs.i = 0; }
  else if (a === 'mopen') mOpen[id] = !mOpen[id];
  else if (a === 'msub') mSub[id] = b.dataset.sub;
  else if (a === 'niv') { sel0 = { niv: id, mat: null }; store.set('revstmg:sel', sel0); }
  else if (a === 'mat') { sel0.mat = sel0.mat === id ? null : id; store.set('revstmg:sel', sel0); }
  else if (a === 'chap') { loadCh(id); picked = true; if (tab === 'fiche') render(); else go('fiche'); window.scrollTo(0, 0); return; }
  else if (a === 'install') { if (installEvt) { installEvt.prompt(); installEvt = null; } }
  else if (a === 'qstart') startQuiz(id, +b.dataset.n);
  else if (a === 'qredo') { const errs = qz.items.filter((it, j) => !it.opts[qz.ans[j]].ok); qz = { kind: qz.kind, items: shuffle(errs).map(it => ({ ...it, opts: qz.kind === 'qcm' ? shuffle(it.opts) : it.opts })), i: 0, ans: errs.map(() => null), done: false }; }
  else if (a === 'qans') { answer(+id); return; }
  else if (a === 'qnext') { next(); return; }
  else if (a === 'qquit') qz = null;
  else if (a === 'mmmode') { mmHide = id === '1'; mmOpen = {}; }
  else if (a === 'mmt') { if (!mmHide) return; mmOpen[id] = !mmOpen[id]; }
  render();
});
document.addEventListener('keydown', e => {
  if (e.target.closest('select,input,textarea') || e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key.toLowerCase();
  if (tab === 'flash' && fs && $('#card')) {
    if (k === ' ' && e.target.id !== 'card') { e.preventDefault(); $('#card').click(); }
    else if (k === 'arrowright') { fMove(1); render(); }
    else if (k === 'arrowleft') { fMove(-1); render(); }
  } else if ((tab === 'qcm' || tab === 'vf') && qz && qz.kind === tab && !qz.done) {
    const map = tab === 'qcm' ? { a: 0, b: 1, c: 2, d: 3, 1: 0, 2: 1, 3: 2, 4: 3 } : { v: 0, f: 1 };
    if (k in map && qz.ans[qz.i] == null) { e.preventDefault(); answer(map[k]); }
    else if (k === 'enter' && qz.ans[qz.i] != null && e.target.id !== 'qnext') { e.preventDefault(); next(); }
  }
});
/* Bouton de thème : Auto (réglage de l'appareil) → Clair → Sombre */
const THEMES = {
  auto: ['Auto', '<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>', 'Thème automatique (comme l’appareil). Cliquer pour passer en clair'],
  light: ['Clair', '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', 'Thème clair. Cliquer pour passer en sombre'],
  dark: ['Sombre', '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>', 'Thème sombre. Cliquer pour revenir en automatique']
};
function setTheme(t) {
  if (!THEMES[t]) t = 'auto';
  const r = document.documentElement; if (t === 'auto') delete r.dataset.theme; else r.dataset.theme = t;
  const [lab, ic, tip] = THEMES[t], b = $('#themeBtn');
  b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${lab}</span>`; b.title = tip; b.setAttribute('aria-label', tip);
  const dark = t === 'dark' || (t === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#16121e' : '#fbf9f6';
  store.set('revstmg:theme', t);
}
$('#themeBtn').addEventListener('click', () => { const k = Object.keys(THEMES); setTheme(k[(k.indexOf(store.get('revstmg:theme') || 'auto') + 1) % k.length]); if (tab === 'carte') drawLinks(); });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => setTheme(store.get('revstmg:theme')));
setTheme(store.get('revstmg:theme'));
window.addEventListener('hashchange', () => go(location.hash.slice(1)));
const sel = $('#chapSel');
function fillSel() { if (!ch) { sel.hidden = true; return; } const L = CHS.filter(c => c.niv === ch.niv && c.mat === ch.mat); sel.innerHTML = L.map(c => `<option value="${esc(c.id)}">${esc(c.court)}</option>`).join(''); sel.value = ch.id; sel.hidden = GEN.includes(tab) || L.length < 2; }
sel.addEventListener('change', () => { loadCh(sel.value); render(); });
const ro = new ResizeObserver(() => { if (tab === 'carte') drawLinks(); });
ro.observe(document.body);
if (document.fonts) document.fonts.ready.then(() => { if (tab === 'carte') drawLinks(); });
loadCh(store.get('revstmg:ch'));
{ const v = store.get('revstmg:sel'); if (v && CAT.some(n => n.id === v.niv)) sel0 = v; else if (ch) sel0 = { niv: ch.niv, mat: ch.mat }; }
if (ch) sel.value = ch.id;
tab = TABS[location.hash.slice(1)] ? location.hash.slice(1) : 'accueil';
if (!ch && !GEN.includes(tab)) { tab = 'reviser'; history.replaceState(null, '', '#reviser'); }
picked = !GEN.includes(tab);
render();
}
