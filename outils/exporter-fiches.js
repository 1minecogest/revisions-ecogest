// Exporte les fiches de révision en PNG, prêtes à publier (réservé à l'enseignant·e).
// Usage : node outils/exporter-fiches.js [dossier]   (Playwright requis : npm i -D playwright)
// Résultat : <dossier>/<chapitre>/instagram-01.png … et tiktok-01.png …
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), url = require('url');
(async () => {
  const out = path.resolve(process.argv[2] || 'exports');
  const page = url.pathToFileURL(path.join(__dirname, '..', 'index.html')).href;
  const b = await chromium.launch(), p = await b.newPage();
  await p.goto(page + '#accueil');
  const ids = await p.evaluate(() => CHAPITRES.filter(c => c.visuel).map(c => c.id));
  for (const id of ids) for (const [fmt, nom] of [['ig', 'instagram'], ['tt', 'tiktok']]) {
    const imgs = await p.evaluate(async ([id, fmt]) => {
      const ch = CHAPITRES.find(c => c.id === id); VISUEL.setFmt(fmt);
      const v = document.createElement('div'); v.innerHTML = VISUEL.view(ch); document.body.appendChild(v);
      await VISUEL.draw(ch, domOf(ch));
      const r = [...v.querySelectorAll('canvas')].map(c => c.toDataURL('image/png')); v.remove(); return r;
    }, [id, fmt]);
    const dir = path.join(out, id); fs.mkdirSync(dir, { recursive: true });
    imgs.forEach((d, i) => fs.writeFileSync(path.join(dir, `${nom}-${String(i + 1).padStart(2, '0')}.png`), Buffer.from(d.split(',')[1], 'base64')));
    console.log(`${id} · ${nom} : ${imgs.length} images`);
  }
  await b.close(); console.log('Fichiers dans', out);
})();
