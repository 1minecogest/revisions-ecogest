/* Fiche de révision visuelle : diapositives dessinées en canvas, prêtes pour Instagram (4:5) et TikTok (9:16).
   Contenu : champ  visuel  du chapitre (voir t1c1.js). Dans les textes :
     ==notion==  → surligné (feutre, couleur du domaine)
     **mot**     → en gras
   Types de blocs : { p }, { li: [...] }, { box: titre, t }, { duo: [{t, d}, {t, d}] }, { grid: [{t, d, c}] } */
(function () {
  const W = 1080, FMT = { ig: { h: 1350, nom: 'Instagram (4:5)' }, tt: { h: 1920, nom: 'TikTok (9:16)' } };
  const INK = '#2b2233', MUTE = '#7a6f80', RED = '#e0262b';
  const TITLE = '"Bagel Fat One", Fredoka, sans-serif', BODY = 'Fredoka, sans-serif';

  /* hasard reproductible : le même surlignage à chaque rendu */
  function rnd(seed) { let s = seed >>> 0 || 1; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296; }

  function grid(g, h) {
    g.fillStyle = '#fdf8fa'; g.fillRect(0, 0, W, h);
    g.strokeStyle = '#efdbe5'; g.lineWidth = 2;
    for (let x = 27; x < W; x += 54) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 27; y < h; y += 54) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
  }

  /* coup de feutre imparfait derrière un mot ou un groupe de mots */
  function marker(g, x, y, w, size, col, r) {
    const top = y - size * .78, hh = size * .95, tilt = (r() - .5) * .03, pad = size * .14;
    g.save(); g.translate(x + w / 2, top + hh / 2); g.rotate(tilt);
    g.globalAlpha = .72; g.globalCompositeOperation = 'multiply'; g.fillStyle = col;
    const L = -w / 2 - pad, R = w / 2 + pad * (.6 + r() * .8), T = -hh / 2, B = hh / 2;
    g.beginPath();
    g.moveTo(L + r() * 6, T + r() * 7);
    for (let i = 1; i <= 4; i++) g.lineTo(L + (R - L) * i / 4, T + (r() - .4) * 8);
    g.quadraticCurveTo(R + 8 + r() * 8, 0, R - r() * 6, B - r() * 5);
    for (let i = 3; i >= 0; i--) g.lineTo(L + (R - L) * i / 4, B + (r() - .6) * 8);
    g.quadraticCurveTo(L - 8 - r() * 6, 0, L + r() * 6, T + r() * 7);
    g.fill();
    g.globalAlpha = .25; g.fillRect(L + 4, T + hh * .35, R - L - 8, hh * .3); // passage plus appuyé
    g.restore();
  }

  /* découpe "texte ==surligné== **gras**" en mots stylés */
  function words(txt) {
    const out = []; let gap = false;
    String(txt).split(/(==[^=]+==|\*\*[^*]+\*\*)/).forEach(part => {
      if (!part) return;
      const hl = part.startsWith('=='), b = part.startsWith('**');
      const t = hl || b ? part.slice(2, -2) : part;
      t.replace(/ ([?!:;»])/g, '\u00a0$1').split(/([ \t\n]+)/).forEach(w => { if (!w) return; if (/^[ \t\n]+$/.test(w)) { gap = true; return; } out.push({ w, hl, b, gap: gap && out.length > 0 }); gap = false; });
    });
    return out;
  }

  /* place le texte (sans dessiner si draw = false) ; renvoie la hauteur utilisée */
  function rich(g, txt, x, y, maxW, size, o, draw) {
    const ws = words(txt), lh = size * 1.32, lines = [[]];
    let cw = 0;
    const font = b => `${b ? 700 : 500} ${size}px ${BODY}`;
    g.font = font(false); const sp = g.measureText(' ').width;
    ws.forEach(t => {
      g.font = font(t.b || t.hl); const ww = g.measureText(t.w).width;
      const cur = lines[lines.length - 1], need = (cur.length && t.gap ? sp : 0) + ww;
      if (cur.length && t.gap && cw + need > maxW) { lines.push([{ ...t, ww, gap: false }]); cw = ww; } else { cur.push({ ...t, ww, gap: cur.length ? t.gap : false }); cw += need; }
    });
    if (draw) lines.forEach((ln, i) => {
      const by = y + size + i * lh; let cx = x;
      if (o.center) { const lw = ln.reduce((s, t) => s + t.ww + (t.gap ? sp : 0), 0); cx = x + (maxW - lw) / 2; }
      const pos = ln.map(t => { const p = cx + (t.gap ? sp : 0); cx = p + t.ww; return p; });
      for (let j = 0; j < ln.length; j++) if (ln[j].hl) {   // un trait par groupe de mots surlignés
        let k = j; while (k + 1 < ln.length && ln[k + 1].hl) k++;
        marker(g, pos[j], by, pos[k] + ln[k].ww - pos[j], size, o.hl, o.r); j = k;
      }
      ln.forEach((t, j) => { g.font = font(t.b || t.hl); g.fillStyle = o.color || INK; g.fillText(t.w, pos[j], by); });
    });
    return lines.length * lh - (lh - size * 1.15);
  }

  function round(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); }

  /* un bloc de contenu ; renvoie sa hauteur */
  function block(g, b, x, y, w, f, o, draw) {
    if (b.p != null) return rich(g, b.p, x, y, w, f, o, draw);
    if (b.li) {
      let h = 0;
      b.li.forEach((t, i) => {
        if (i) h += f * .55;
        if (draw) { g.fillStyle = o.c; g.beginPath(); g.arc(x + f * .32, y + h + f * .62, f * .2, 0, 7); g.fill(); }
        h += rich(g, t, x + f * 1.05, y + h, w - f * 1.05, f, o, draw);
      });
      return h;
    }
    if (b.box) {
      const pad = f * .8, th = f * 1.05;
      const inner = rich(g, b.t, x + pad, 0, w - 2 * pad, f, o, false);
      const h = pad * 1.7 + th + f * .4 + inner;
      if (draw) {
        g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(-.006); g.translate(-x - w / 2, -y - h / 2);
        round(g, x, y, w, h, 26); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 5; g.strokeStyle = o.c; g.stroke(); g.restore();
        g.font = `${th}px ${TITLE}`; g.fillStyle = o.c; g.fillText(b.box, x + pad, y + pad + th * .85);
        rich(g, b.t, x + pad, y + pad + th + f * .4, w - 2 * pad, f, o, true);
      }
      return h;
    }
    if (b.duo || b.grid) {
      const items = b.duo || b.grid, cols = b.duo ? 2 : (items.length > 4 ? 2 : items.length > 2 ? 2 : items.length), gap = f * .8;
      const cw = (w - gap * (cols - 1)) / cols, pad = f * .65, th = f * 1.02;
      const hs = items.map(it => pad * 2 + th + f * .3 + rich(g, it.d, 0, 0, cw - 2 * pad, f * .9, o, false));
      let h = 0;
      for (let r0 = 0; r0 < items.length; r0 += cols) {
        const row = items.slice(r0, r0 + cols), rh = Math.max(...hs.slice(r0, r0 + cols));
        const off = row.length < cols ? (w - (row.length * cw + (row.length - 1) * gap)) / 2 : 0;
        if (draw) row.forEach((it, j) => {
          const bx = x + off + j * (cw + gap), by = y + h, c = it.c || o.c;
          round(g, bx, by, cw, rh, 24); g.fillStyle = '#fff'; g.fill(); g.lineWidth = 4; g.strokeStyle = c; g.stroke();
          round(g, bx, by, cw, th + pad * 1.25, [24, 24, 0, 0]); g.globalAlpha = .16; g.fillStyle = c; g.fill(); g.globalAlpha = 1;
          g.font = `${th}px ${TITLE}`; g.fillStyle = c; g.fillText(it.t, bx + pad, by + pad + th * .82, cw - 2 * pad);
          rich(g, it.d, bx + pad, by + pad + th + f * .45, cw - 2 * pad, f * .9, o, true);
        });
        h += rh + (r0 + cols < items.length ? gap : 0);
      }
      return h;
    }
    return 0;
  }

  /* logo provisoire « Une minute d'écogest » (à remplacer par le vrai logo) */
  function logo(g, h) {
    g.font = `40px ${TITLE}`; const x = W - 84 - 104 - g.measureText('Une minute').width, y = h - 130;
    g.save(); g.strokeStyle = RED; g.lineWidth = 4.5; g.lineCap = g.lineJoin = 'round';
    const bx = x + 10, by = y + 8;   // petit cerveau griffonné
    g.beginPath();
    g.moveTo(bx + 8, by + 52); g.bezierCurveTo(bx - 14, by + 44, bx - 8, by + 14, bx + 12, by + 14);
    g.bezierCurveTo(bx + 14, by - 4, bx + 40, by - 6, bx + 46, by + 6); g.bezierCurveTo(bx + 60, by - 4, bx + 82, by + 8, bx + 76, by + 26);
    g.bezierCurveTo(bx + 92, by + 34, bx + 86, by + 60, bx + 66, by + 58); g.bezierCurveTo(bx + 58, by + 72, bx + 30, by + 70, bx + 26, by + 58);
    g.bezierCurveTo(bx + 20, by + 64, bx + 8, by + 62, bx + 8, by + 52); g.stroke();
    g.beginPath(); g.moveTo(bx + 42, by + 10); g.bezierCurveTo(bx + 30, by + 26, bx + 54, by + 34, bx + 40, by + 52);
    g.moveTo(bx + 16, by + 30); g.bezierCurveTo(bx + 26, by + 24, bx + 30, by + 40, bx + 22, by + 44);
    g.moveTo(bx + 62, by + 22); g.bezierCurveTo(bx + 54, by + 32, bx + 74, by + 38, bx + 64, by + 46); g.stroke();
    g.font = `40px ${TITLE}`; g.fillStyle = RED; g.fillText('Une minute', x + 104, y + 44);
    g.font = `600 30px ${BODY}`; g.fillStyle = '#8a8490'; g.fillText("d'écogest", x + 106, y + 80);
    g.restore();
  }

  function slide(cv, ch, s, i, n, fmt, dom) {
    const h = FMT[fmt].h, g = cv.getContext('2d'); cv.width = W; cv.height = h;
    const o = { c: dom.c, hl: dom.hl, r: rnd(ch.id.length * 977 + i * 131 + 7) };
    grid(g, h);
    const M = 84, top = 92, bottom = h - 170;
    // bandeau matière
    g.font = `600 28px ${BODY}`; const tag = (ch.matiere + (ch.q ? ' · Q ' + ch.q : '')).toUpperCase(), tw = g.measureText(tag).width;
    round(g, M, top - 44, tw + 44, 56, 28); g.fillStyle = dom.c; g.fill(); g.fillStyle = '#fff'; g.fillText(tag, M + 22, top - 6);
    if (s.cover) {
      const tsz = fmt === 'tt' ? 118 : 104; g.font = `${tsz}px ${TITLE}`;
      // titre en plusieurs lignes, surligné en entier
      const ws = ch.titre.split(' '), lines = [''];
      ws.forEach(w => { const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (g.measureText(t).width > W - 2 * M && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; });
      let y = (fmt === 'tt' ? h * .3 : h * .27);
      lines.forEach((l, k) => { const lw = g.measureText(l).width; marker(g, M, y + k * tsz * 1.18, lw, tsz * .9, dom.hl, o.r); });
      lines.forEach((l, k) => { g.font = `${tsz}px ${TITLE}`; g.fillStyle = INK; g.fillText(l, M, y + k * tsz * 1.18); });
      y += lines.length * tsz * 1.18 + 30;
      const big = fmt === 'tt' ? 1.25 : 1;
      y += rich(g, s.sous || ch.theme, M, y, W - 2 * M, 40 * big, { ...o, color: MUTE }, true) + 60 * big;
      if (s.points) s.points.forEach(p => { y += block(g, { li: [p] }, M, y, W - 2 * M, 46 * big, o, true) + 24 * big; });
      g.font = `600 40px ${BODY}`; g.fillStyle = dom.c; g.fillText('Fiche de révision  →', M, bottom - 10);
    } else {
      // titre de la diapo
      let f = fmt === 'tt' ? 60 : 48, tsz = fmt === 'tt' ? 92 : 80, blocksH, avail;
      const titleH = () => { g.font = `${tsz}px ${TITLE}`; const ws = s.titre.replace(/ ([?!:;])/g, '\u00a0$1').split(' '); let l = '', n = 1; ws.forEach(w => { const t = l ? l + ' ' + w : w; if (g.measureText(t).width > W - 2 * M && l) { n++; l = w; } else l = t; }); return n * tsz * 1.12; };
      // réduit la taille du texte jusqu'à ce que tout tienne
      for (let k = 0; k < 30; k++) {
        avail = bottom - (top + 48) - titleH() - 40;
        blocksH = s.blocs.reduce((t, b, j) => t + block(g, b, M, 0, W - 2 * M, f, o, false) + (j ? f * .9 : 0), 0);
        if (blocksH <= avail) break; f -= 1; if (tsz > 60) tsz -= 1.5;
      }
      let y = top + 48;
      g.font = `${tsz}px ${TITLE}`; g.fillStyle = INK;
      const ws = s.titre.replace(/ ([?!:;])/g, '\u00a0$1').split(' '); let l = '';
      const put = t => { y += tsz * 1.12; g.fillText(t, M, y - tsz * .2); };
      ws.forEach(w => { const t = l ? l + ' ' + w : w; if (g.measureText(t).width > W - 2 * M && l) { put(l); l = w; } else l = t; }); put(l);
      g.fillStyle = dom.c; round(g, M, y + 14, 150, 10, 5); g.fill();
      y += 50 + Math.max(0, (avail - blocksH) * (fmt === 'tt' ? .35 : .2));
      s.blocs.forEach((b, j) => { if (j) y += f * .9; y += block(g, b, M, y, W - 2 * M, f, o, true); });
    }
    g.font = `600 30px ${BODY}`; g.fillStyle = MUTE; g.fillText(`${i + 1}/${n}`, M, h - 70);
    logo(g, h);
  }

  let fmt = 'ig', ready = null, dl;
  const fontsReady = () => ready || (ready = Promise.all([`80px "Bagel Fat One"`, `500 40px Fredoka`, `600 40px Fredoka`, `700 40px Fredoka`].map(f => document.fonts.load(f))).catch(() => {}));
  /* enregistrement : capacité « downloads » dans l'artefact Claude, lien classique ailleurs (GitHub Pages) */
  const saver = () => dl || (dl = (window.claude && window.claude.use ? window.claude.use('downloads') : Promise.resolve(null)).catch(() => null));

  async function save(cv, name) {
    const blob = await new Promise(r => cv.toBlob(r, 'image/png'));
    const d = await saver();
    if (d) { try { await d.save({ filename: name, data: blob }); return true; } catch (e) { if (e && e.code === 'declined') return false; } }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000); return true;
  }

  window.VISUEL = {
    view(ch) {
      if (!ch.visuel) return `<div class="empty"><h2>Pas encore de fiche de révision pour ce chapitre</h2></div>`;
      const n = ch.visuel.length;
      return `<div class="vbar"><div class="seg" role="group" aria-label="Format">${Object.entries(FMT).map(([k, f]) => `<button data-act="vfmt" data-id="${k}" class="${k === fmt ? 'on' : ''}" aria-pressed="${k === fmt}">${f.nom}</button>`).join('')}</div>
        <button class="btn" data-act="vall">Télécharger les ${n} images</button><span class="vmsg" id="vmsg" role="status"></span></div>
        <p class="sub" style="margin:0 0 14px">Une fiche en ${n} images, à faire défiler comme un carrousel. Format ${FMT[fmt].nom}, en 1080 × ${FMT[fmt].h} pixels.</p>
        <div class="vgrid ${fmt}">${ch.visuel.map((s, i) => `<figure class="vslide"><canvas id="vs${i}" width="1080" height="${FMT[fmt].h}" aria-label="Image ${i + 1} : ${String(s.titre || ch.titre).replace(/[<>"&]/g, '')}"></canvas><figcaption><span>${i + 1}. ${String(s.cover ? 'Couverture' : s.titre).replace(/[<>&]/g, '')}</span><button class="btn ghost" data-act="vone" data-id="${i}">Télécharger</button></figcaption></figure>`).join('')}</div>`;
    },
    async draw(ch, dom) {
      if (!ch.visuel) return; await fontsReady();
      ch.visuel.forEach((s, i) => { const cv = document.getElementById('vs' + i); if (cv) slide(cv, ch, s, i, ch.visuel.length, fmt, dom); });
    },
    setFmt(k) { if (FMT[k]) fmt = k; },
    async one(ch, i) { const cv = document.getElementById('vs' + i); if (cv) return save(cv, `${ch.id}-${fmt === 'ig' ? 'instagram' : 'tiktok'}-${String(i + 1).padStart(2, '0')}.png`); },
    async all(ch, msg) {
      for (let i = 0; i < ch.visuel.length; i++) {
        msg(`Image ${i + 1} sur ${ch.visuel.length}…`);
        const ok = await this.one(ch, i); if (ok === false) { msg('Téléchargement annulé.'); return; }
        await new Promise(r => setTimeout(r, 400));
      }
      msg('Terminé : ' + ch.visuel.length + ' images enregistrées.');
    }
  };
})();
