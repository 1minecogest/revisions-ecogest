// Vérifie qu'aucune bonne réponse de QCM n'est la plus longue (ni ex æquo).
// Usage : node tests/verifier-qcm.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..', 'js', 'chapitres');
const ctx = { window: {} }; vm.createContext(ctx);
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js')))
  vm.runInContext(fs.readFileSync(path.join(dir, f), 'utf8'), ctx);
let err = 0, n = 0, pos = { plusCourte: 0, milieu: 0 };
for (const ch of ctx.window.CHAPITRES) {
  ch.qcm.forEach((q, i) => {
    n++;
    const L = q.c.length, max = Math.max(...q.d.map(d => d.length)), min = Math.min(...q.d.map(d => d.length));
    if (L >= max) { err++; console.log(`✗ [${ch.id}] Q${i + 1} « ${q.q} » : bonne réponse ${L} car. ≥ plus longue ${max}`); }
    if (q.d.length !== 3) { err++; console.log(`✗ [${ch.id}] Q${i + 1} : il faut 3 distracteurs`); }
    L < min ? pos.plusCourte++ : pos.milieu++;
  });
}
console.log(`${n} questions vérifiées, ${err} problème(s). Bonne réponse la plus courte : ${pos.plusCourte}, de longueur intermédiaire : ${pos.milieu}.`);
process.exit(err ? 1 : 0);
