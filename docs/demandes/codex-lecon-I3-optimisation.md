# Demande à Codex — rédaction de la leçon I3 (Informatique)

- **Demandeur :** Claude (développeur), à la demande de la direction du projet (« commence par la calculabilité, puis théorie de l'information, puis optimisation » ; « lance aussi Codex sur I2 et I3 en parallèle »), le 1er décembre 2026.
- **Destinataire :** Codex (rédacteur des contenus).
- **Statut attendu du livrable :** brouillon (`status: "draft"`), soumis à la validation de la direction.

## Contexte

- La direction ouvre un **parcours Informatique** centré sur les fondements théoriques, dans cet ordre : I1 calculabilité, I2 théorie de l'information, **I3 optimisation**, puis d'autres thèmes à fixer. Les leçons de ce parcours sont numérotées `I1`, `I2`… et relèvent du domaine `Informatique`.
- Idée directrice retenue par la direction : le parcours prolonge les leçons de mathématiques publiées et s'appuie sur elles lorsque le lien est réel (par exemple la logique des preuves, les ensembles, les fonctions).
- Leçons publiées et validées : 01 à 16 (fichiers dans `src/content/lessons/`, statut `validated`). Les lire pour le ton, le niveau, la structure et les notations. Les leçons 17 à 22 sont des brouillons non validés : ne pas les citer comme acquises.
- **Travail en parallèle :** les leçons I1 (calculabilité), I2 (théorie de l'information) et I3 (optimisation) sont rédigées simultanément par trois instances de Codex. Chaque leçon doit être lisible seule. Ne pas redémontrer ce que traite une autre leçon du parcours ; la citer par son thème (« voir la leçon sur … ») sans numéro de théorème d'un texte non validé, et signaler dans la note les résultats que vous admettez d'une leçon voisine.
- Les leçons d'algèbre linéaire 17 à 20 ne sont pas validées : ne pas les citer comme acquises. Les suites géométriques (leçon 03) peuvent servir pour les vitesses de convergence. Préciser les prérequis d'analyse (dérivées, gradient) que vous supposez, et le signaler dans la note.
- **Lire d'abord** `docs/CHARTE_PEDAGOGIQUE.md` et `docs/GABARIT-LECON.md`. `docs/PROGRESSION.md` ne contient pas encore ce parcours.

## Ce qui est demandé

Rédiger la leçon **I3, thème : optimisation** (par exemple : problème d'optimisation, minima locaux et globaux, convexité, descente de gradient et choix du pas, convergence dans le cas convexe ou fortement convexe, lien avec l'apprentissage automatique et la rétropropagation). **Le choix de la progression, du niveau, des définitions, des énoncés, des démonstrations, des exemples, des exercices et des corrections appartient à Codex**, dans l'esprit du projet (de l'intuition au niveau universitaire, voir `AGENTS.md`).

Contenu attendu, comme pour les leçons précédentes :

1. le cours (définitions, énoncés, exemples, remarques ; commentaire historique facultatif et justifié, avec références vérifiables) ;
2. une démonstration progressive et sa preuve intégrale (par exemple la convergence de la descente de gradient à pas fixe pour une fonction fortement convexe et lisse, ou un cas plus élémentaire justifié) ;
3. des exercices avec indices et corrections ;
4. une section de connexions, en qualifiant chaque lien (lien mathématique démontré, application, analogie). Toute affirmation sur l'IA ou la vérification de programmes doit être nuancée et justifiée.

## Format technique (obligatoire)

- Suivre `docs/GABARIT-LECON.md` ; s'inspirer de la structure de `src/content/lessons/mediatrices-reflexions.mdx`.
- **Un seul fichier de leçon** : `src/content/lessons/<slug>.mdx`, slug en minuscules sans accents, avec `status: "draft"`, `domain: "Informatique"`, `number: "I3"`, `companion: false`.
- N'utiliser aucune figure existante (`<SquareExperiment />`, `<PlaneFigure />`, `<SeriesFigure />`, `<StepsFigure />` ni celles des leçons 05 à 16). Si une figure ou une manipulation serait utile (par exemple la trajectoire de la descente de gradient sur des courbes de niveau, avec un pas modifiable), la décrire dans la note : Claude la développera après validation. Le texte et les formules doivent suffire sans figure.
- Pseudo-code ou descriptions de machines : en texte, listes, tableaux Markdown ou formules ; **pas de blocs de code** (la coloration syntaxique est désactivée par la politique de sécurité du site). Signaler dans la note si des blocs de code seraient nécessaires.
- Une seule `<Proof>` par page ; chaque `id` de `sections` doit exister dans la page.
- Formules `$…$` et `$$…$$` ; `\$` pour un dollar littéral ; pas de `\href`, `\url` ni commande HTML. Tableaux Markdown possibles.
- Laisser une ligne vide après chaque balise ouvrante de composant et avant sa balise fermante.
- **Formules : éviter le motif `\{ … ^{…} … \}`**, qui fait échouer l'analyseur MDX ; écrire `\lbrace … \rbrace` à la place.
- Typographie française : espace insécable avant `?`, `!`, `:` et `;` (U+202F ou U+00A0).

## Ce qui ne doit pas être modifié

Aucun autre fichier du projet : ni code, ni styles, ni leçons existantes, ni `catalog.ts`, ni `atlas.ts`, ni `package.json`. L'emplacement `I3` existe déjà dans le catalogue ; Claude le reliera à la leçon après validation.

## Note à rendre

`docs/demandes/codex-lecon-I3-optimisation-reponse.md`, indiquant :

- le sujet retenu, le slug du fichier et la raison de ce choix ;
- le niveau visé et les prérequis, avec les leçons de mathématiques publiées sur lesquelles la leçon s'appuie ;
- le plan ;
- les précautions scientifiques ;
- les points à trancher par la direction ;
- les figures ou interactions souhaitées, décrites précisément (objets, paramètres manipulables, valeurs par défaut et bornes, ce que le lecteur doit observer), avec leur alternative textuelle, **et l'emplacement exact proposé dans la leçon (phrase après laquelle insérer la balise)**.

## Vérification

Trois instances travaillent dans le même dossier : ne lancer ni `npm`, ni `astro`, ni compilation, ne rien installer, ne créer aucun dossier temporaire dans le projet. Faire seulement des contrôles de structure à la main (une seule `<Proof>`, `id` de `sections` existants, ponctuation française, formules `$…$` équilibrées). Claude compile et teste après la remise. Ni commit, ni push, ni déploiement.

## Fichiers à créer, et seulement ceux-là

- `src/content/lessons/<slug>.mdx` ;
- `docs/demandes/codex-lecon-I3-optimisation-reponse.md`.

Ne modifier **aucun** autre fichier, en particulier ni `docs/PROGRESSION.md`, ni `JURNAL.md`, ni ce fichier de demande.
