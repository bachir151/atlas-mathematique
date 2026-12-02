# Réponse — leçon I2, théorie de l’information

**Statut :** brouillon soumis à la direction, non validé. Fichier : `src/content/lessons/theorie-information.mdx` ; slug choisi pour identifier clairement le thème sans limiter la leçon à un algorithme particulier.

## Sujet, niveau et prérequis

Parcours de découverte jusqu’au début de licence : information propre, entropie d’une source finie, codes binaires sans préfixe, inégalité de Kraft et borne de longueur moyenne, construction approchée et codage par blocs, puis entropie croisée et divergence. Sommes finies, fractions, puissances, logarithmes et dérivation élémentaire pour la preuve sont nécessaires. Les lois finies, l’espérance et l’indépendance des émissions sont introduites dans le texte ; aucune leçon de probabilités publiée n’est supposée. Les leçons publiées sur les groupes et morphismes apportent une familiarité facultative avec les ensembles et fonctions, sans résultat spécifique emprunté. Aucun résultat des leçons I1, I3 ou des brouillons 17 à 22 n’est admis.

## Plan

1. Comparer deux codes pour quatre lettres.
2. Définir loi, information, entropie et code préfixe ; énoncer la borne et construire des codes proches, puis passer aux blocs indépendants.
3. Démontrer progressivement et intégralement la borne au moyen de Kraft et d’une inégalité logarithmique.
4. Relier divergence et perte logarithmique, puis discuter compression et apprentissage.
5. Quatre exercices corrigés et une reconstruction du raisonnement.

## Précautions scientifiques

La borne concerne une moyenne pour une loi finie et un code préfixe binaire, pas chaque message. Les blocs supposent des émissions indépendantes de même loi et un découpage connu. Les symboles impossibles sont omis pour la construction approchée ; les coûts de modèle et de format ne sont pas inclus. Le mot vide exige un nombre d’émissions connu. L’égalité de la divergence et son cas infini sont précisés. Les interactions ne constitueraient pas des preuves. La leçon ne présente ni optimalité de Huffman ni théorème général de compression des sources dépendantes. Aucun bloc de code n’est nécessaire.

## Décisions à prendre

Valider ou demander une révision du contenu et du niveau, notamment l’usage de la dérivée et du logarithme naturel dans la preuve. Décider si le choix de traiter les codes préfixes et le codage par blocs, sans développer Huffman, convient pour I2. Valider séparément l’interaction proposée avant son intégration.

## Interaction proposée

Après la phrase exacte « Une observation sur quelques messages ne suffit pas à répondre pour tous les codes. », proposer une comparaison de codes pour quatre symboles $A,B,C,D$. Quatre poids entiers de 0 à 16, par défaut 8, 4, 2, 2, sont normalisés par leur somme, qui doit être strictement positive. Deux codes fixes sélectionnables : longueurs $(2,2,2,2)$ avec mots $00,01,10,11$, et longueurs $(1,2,3,3)$ avec mots $0,10,110,111$. Afficher pour chaque symbole sa probabilité, son mot et sa contribution à la longueur moyenne, puis $L$ et $H$ en bits avec arrondi indiqué. Faire observer que le code court pour $A$ profite à une source où $A$ est fréquent, mais peut être moins efficace pour d’autres distributions ; comparer une moyenne calculée, sans affirmer une optimalité générale.

Alternative textuelle permanente : tableau complet des poids, probabilités, mots, longueurs, contributions, $H$ et $L$, actualisé avec les paramètres ; les valeurs par défaut et leur calcul $H=L=7/4$ sont déjà exposés dans la leçon. La manipulation doit rester utilisable au clavier et ses résultats lisibles sans dessin. La direction décide de son opportunité et de son emplacement.
