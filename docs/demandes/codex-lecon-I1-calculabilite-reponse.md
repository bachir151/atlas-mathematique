# Réponse — leçon I1 : calculabilité

**Statut :** brouillon soumis à la direction, non validé. Livrable : `src/content/lessons/calculabilite-arret.mdx` (slug `calculabilite-arret`).

## Sujet et choix

Le parcours va des calculs finis à la reconnaissance, à la décision et à l’indécidabilité de l’arrêt, puis présente une réduction. La machine de Turing déterministe rend explicites la description finie, les étapes locales et la possibilité d’un calcul infini. La simulation universelle est expliquée par son principe de construction ; la thèse de Church-Turing est distinguée du théorème. La leçon ne prétend pas démontrer l’équivalence de tous les modèles ni le théorème de Rice.

## Niveau et prérequis

Découverte accessible avec les entiers, les mots, les ensembles et les fonctions ; preuve, reconnaissance du complément et réduction au niveau début de licence. Les leçons validées 01 et 06 familiarisent avec les transformations et leur composition, sans que leur théorie des groupes soit requise. L’implication, l’équivalence, la contradiction et les codages finis sont expliqués ou utilisés explicitement. Les brouillons 17 à 22 ne sont pas des prérequis.

## Plan

1. Attente finie et question universelle de l’arrêt.
2. Machines, codage, simulation, fonctions partielles, décision et reconnaissance.
3. Preuve progressive et intégrale par diagonalisation.
4. Réduction et portée pour la vérification des programmes.
5. Quatre exercices corrigés et reconstruction du raisonnement.

## Précautions scientifiques

Le ruban et le temps sont non bornés dans le modèle ; toute entrée et toute description restent finies. L’arrêt comprend les deux états terminaux. Le codage est effectif et les codes invalides sont traités explicitement. La simulation universelle est décrite à son principe plutôt que développée transition par transition ; la construction détaillée reste un approfondissement possible. Le théorème ne dit pas qu’aucun programme particulier ne peut être analysé, ni qu’un outil doit toujours échouer. Une observation bornée ne prouve pas une divergence. Aucune affirmation générale sur les capacités de l’IA n’est déduite du théorème.

## Décisions proposées à la direction

Valider ou demander une révision du niveau et de l’étendue : fonctions partielles et réductions figurent dès I1 ; la construction détaillée d’une machine universelle et Rice sont laissés à une suite éventuelle. Valider séparément le contenu et l’interaction proposée avant son développement. Aucun bloc de code n’est nécessaire.

## Interaction proposée

Après la phrase exacte « Pour cette seconde procédure, c’est la règle elle-même qui justifie qu’elle ne s’arrêtera pas, et non le seul fait de l’avoir observée longtemps. » dans l’exploration, proposer un simulateur de deux règles sur un entier et un compteur d’étapes.

- Choix de règle : décrémenter jusqu’à zéro puis s’arrêter, ou incrémenter indéfiniment. Défaut : décrémenter.
- Entier initial réglable de 0 à 20, défaut 3. Boutons « Une étape » et « Recommencer » ; chaque étape de la première règle diminue l’entier s’il est positif, et depuis zéro produit l’arrêt. La seconde l’augmente d’une unité à chaque étape. Limiter la simulation à 100 étapes, en indiquant que cette limite est celle de l’outil et non un arrêt de la procédure simulée.
- Afficher la règle, l’entier courant, le nombre d’étapes, l’état « en cours » ou « arrêté », et l’historique des valeurs. Après 100 étapes sans arrêt, afficher « limite de simulation atteinte », sans conclure à une divergence par observation. L’utilisateur observe un arrêt et compare une suite toujours croissante sur la portion affichée ; la règle, non la simulation finie, prouve la divergence de l’incrémentation.
- Alternative textuelle toujours disponible : tableau des étapes et valeurs avec état, ainsi que l’exemple fixe 3, 2, 1, 0 puis arrêt pour la première règle et 3, 4, 5, 6 puis continuation pour la seconde. Commandes accessibles au clavier, sans animation obligatoire.

## Suite proposée, à arbitrer

- **I2 — théorie de l’information :** information et incertitude sur un espace fini, entropie, codage sans perte et limites, avec hypothèses probabilistes explicites.
- **I3 — optimisation :** fonction objectif et contraintes, existence d’un optimum sous hypothèses, recherche locale et exemple de méthode, distinction entre optimum local et global.
- Puis, selon la direction : algorithmes et complexité (ressources et décidabilité), logique et types (preuves et programmes), codes correcteurs et cryptographie (modèles de bruit et sécurité), concurrence et systèmes distribués (états et synchronisation), enfin métaheuristiques (heuristiques et garanties). L’ordre après I3 reste ouvert et chaque thème demandera ses propres prérequis.
