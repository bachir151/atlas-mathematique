# Réponse — leçon I3 : optimisation

**Statut : brouillon, soumis à la validation de la direction.**

## Sujet et choix

Leçon `src/content/lessons/optimisation-descente-gradient.mdx`, slug `optimisation-descente-gradient`. Le titre nomme à la fois le problème général et la méthode étudiée. La preuve porte sur une quadratique à une variable : elle donne une classification exacte de tous les pas positifs, y compris les cas limites, sans supposer de résultats d’analyse convexe avancée.

## Niveau et prérequis

Parcours principal : fin de lycée à début de licence. Dérivée d’une fonction réelle, règles de calcul, limites des suites géométriques et raisonnement par récurrence. La leçon 03 publiée fournit le lien avec les suites géométriques ; le calcul des carrés et des distances s’inscrit dans les outils employés par la leçon 02 publiée. Les notions de dérivée et de limite sont supposées acquises et ne sont pas établies dans ces leçons. Le passage à plusieurs variables suppose dérivées partielles, différentiabilité, produit scalaire et approximation au premier ordre ; le gradient est rappelé. La preuve principale et les exercices restent accessibles à une variable. Aucune leçon 17 à 22 ni aucun résultat des leçons simultanées I1 et I2 n’est admis ou cité.

## Plan

1. Expérience numérique sur une parabole et effet du pas.
2. Domaine admissible, minima locaux et globaux, convexité, gradient et points stationnaires ; proposition sur les minima locaux convexes.
3. Théorème exact sur la descente quadratique : démonstration progressive et preuve intégrale.
4. Connexions qualifiées aux suites géométriques et à l’apprentissage automatique, avec calcul élémentaire de rétropropagation.
5. Quatre exercices corrigés et reconstruction du raisonnement.

## Précautions scientifiques

La convergence démontrée concerne exclusivement la quadratique scalaire et le pas fixe décrits, en calcul exact. Le cas d’un départ au minimum est traité séparément. La convexité ne garantit pas l’existence d’un minimum ; le caractère stationnaire ne suffit pas à caractériser un minimum et la nécessité au bord d’un domaine contraint échoue en général. Les exemples numériques et l’interaction proposée ne constituent pas une preuve. La rétropropagation calcule des dérivées ; elle n’est pas elle-même une garantie d’optimisation ni de généralisation. Aucun bloc de code n’est nécessaire.

## Décisions à prendre

Valider ou demander une révision du niveau et du choix d’une preuve quadratique plutôt qu’un théorème général de convergence convexe ou fortement convexe. Valider les formulations scientifiques, l’application à l’apprentissage et l’interaction proposée avant intégration. Les prérequis d’analyse restent à articuler avec un futur parcours d’analyse. Aucun contenu n’est présenté comme déjà validé.

## Interaction proposée

Après la phrase exacte « Ces essais suggèrent que le choix du pas importe. Ils ne prouvent pas à eux seuls ce qui arrive à tous les départs ni pour tous les pas. » dans la section Exploration : représentation de $f(x)=(x-2)^2$ et des itérés, avec tableau des positions, erreurs et valeurs de $f$. Paramètres : point initial entier de −4 à 4, défaut 0 ; pas choisi parmi 1/4, 1/2, 1 et 3/2, défaut 1/4 ; boutons avancer d’une étape et recommencer, jusqu’à 8 étapes. Montrer l’approche, l’arrivée immédiate, l’alternance ou l’éloignement suivant le pas ; si le départ vaut 2, montrer la suite constante. Signaler que le tracé peut être borné et afficher les valeurs même lorsque les points sortent du cadre. Alternative textuelle toujours disponible : formule de récurrence, valeurs exactes sous forme de fractions, tableau et description de l’évolution ; commandes au clavier. Cette observation illustre les cas, tandis que le théorème les démontre pour tous les pas positifs et tous les départs.
