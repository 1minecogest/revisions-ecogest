# 1minecogest

Application web de révision pour la **1re STMG (management)**, à compléter chapitre après chapitre.

Pour chaque chapitre :

- **Récap de cours** : la fiche complète, l'essentiel en quelques phrases, le vocabulaire, la capacité et les notions.
- **Schémas** : le chemin « individu → organisation », le cadre juridique, les formes juridiques, l'organigramme et les ressources.
- **Carte mentale** : toute la leçon sur une page, avec un *mode révision* qui cache les détails.
- **Flashcards** : 25 cartes à retourner, à classer en « Je sais » ou « À revoir ».
- **QCM** : questions corrigées et expliquées. Les réponses sont mélangées à chaque partie, et **la bonne réponse n'est jamais la plus longue** (vérifié automatiquement).
- **Vrai ou faux** : affirmations corrigées et expliquées.

La progression (cartes maîtrisées, meilleurs scores) est enregistrée dans le navigateur de l'élève (`localStorage`) : rien n'est envoyé sur Internet.

Chapitre disponible : **Thème 1, chapitre 1 : L'organisation de l'action collective**.

## Publier sur GitHub Pages

1. Créer un dépôt sur GitHub (par exemple `revisions-stmg`), public.
2. Déposer tous les fichiers de ce dossier à la racine du dépôt (bouton **Add file → Upload files**, ou `git push`).
3. Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, choisir la branche `main` et le dossier `/ (root)`, puis **Save**.
4. Au bout d'une minute, l'application est en ligne à l'adresse `https://1minecogest.github.io/revisions-ecogest/`.

Chaque onglet a son lien direct, à partager aux élèves : `…/#fiche`, `…/#schemas`, `…/#carte`, `…/#flash`, `…/#qcm`, `…/#vf`.

Aucune installation ni compilation : ce sont des fichiers HTML, CSS et JavaScript simples. Pour tester en local, il suffit d'ouvrir `index.html` dans un navigateur.

## Organisation des fichiers

```
index.html                      page de l'application
css/style.css                   charte graphique (Fredoka + Atkinson Hyperlegible, couleurs pastel)
js/app.js                       moteur : onglets, flashcards, QCM, vrai/faux, carte mentale
js/chapitres/t1c1.js            contenu du chapitre 1 (fiche, vocabulaire, carte, flashcards, QCM, vrai/faux)
js/chapitres/t1c1-schemas.js    schémas du chapitre 1
tests/verifier-qcm.js           contrôle : aucune bonne réponse n'est la plus longue
.github/workflows/verifier.yml  lance ce contrôle à chaque envoi sur GitHub
.nojekyll                       sert les fichiers tels quels sur GitHub Pages
```

## Ajouter un chapitre

1. Copier `js/chapitres/t1c1.js` en `js/chapitres/t1c2.js` (par exemple).
2. Changer `id` (`'t1c2'`), `court`, `titre`, puis remplacer les contenus : `sections`, `essentiel`, `vocab`, `ressources` (facultatif), `carte`, `flash`, `qcm`, `vf`.
3. Pour les schémas, copier `t1c1-schemas.js` en `t1c2-schemas.js` et remplacer `SCHEMAS.t1c1` par `SCHEMAS.t1c2` (facultatif : sans ce fichier, l'onglet l'indique simplement).
4. Ajouter les lignes dans `index.html`, avant `js/app.js` :
   ```html
   <script src="js/chapitres/t1c2.js"></script>
   <script src="js/chapitres/t1c2-schemas.js"></script>
   ```
5. Le menu déroulant en haut à droite propose alors le nouveau chapitre.

### Règles pour écrire un QCM

Dans les fichiers de chapitre, chaque question s'écrit ainsi :

```js
{ q: "La question…", c: "la bonne réponse", d: ["distracteur 1", "distracteur 2", "distracteur 3"], e: "L'explication affichée après la réponse." }
```

- `c` est **toujours** la bonne réponse ; l'ordre est mélangé à l'affichage.
- `c` ne doit **jamais** être la plus longue des quatre propositions : au moins un distracteur doit être plus long.
- Varier : la bonne réponse ne doit pas non plus être systématiquement la plus courte.

Pour vérifier avant de publier (Node.js requis) :

```bash
node tests/verifier-qcm.js
```

Sur GitHub, ce contrôle est lancé automatiquement à chaque envoi (onglet **Actions**) : une croix rouge signale la question à corriger.

### Vrai / faux et flashcards

```js
{ s: "L'affirmation.", v: true, e: "La correction." }          // vrai / faux
{ id: 'f26', r: 'Vocabulaire', q: 'Recto', a: 'Verso' }        // flashcard (id unique dans le chapitre)
```

## Verrouiller ou débloquer un chapitre
Le fichier `js/publication.js` liste les chapitres visibles sur le site public :

```js
window.CHAPITRES_PUBLIES = ['t1c1', 't1c2'];
```

Un chapitre absent de la liste est verrouillé : il n'apparaît plus dans « Réviser » (la question du programme s'affiche « à venir ») et ses liens directs ramènent à « Réviser ». L'aperçu privé montre toujours tous les chapitres, avec un cadenas sur ceux qui sont verrouillés.
