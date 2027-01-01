---
title: "Convex Frogs : ce qu’un problème classé 3500 m’a appris"
date: 2027-01-01
description: "D’un énoncé mal compris à une idée qui partait dans la mauvaise direction, puis à la compréhension de la solution officielle."
---

J’ai récemment étudié un problème de l’ICPC classé 3500 : [Convex Frogs](https://codeforces.com/contest/2299/problem/N).

Avant même de chercher une solution, j’ai passé beaucoup de temps à comprendre l’énoncé. Et quand j’ai comparé mon idée à la solution officielle, il restait un écart. Cet article retrace mon raisonnement, l’endroit où il a dévié et la façon dont j’ai fini par comprendre la solution officielle.

## Ce que dit l’énoncé

Un étang carré a un côté de 2·10¹⁸ et, en son centre, se trouve un petit carré de côté 2·10⁶. Les n grenouilles partent toutes du petit carré. L’aire de l’étang vaut 10²⁴ fois celle du petit carré : les grenouilles ont donc énormément de place.

Une grenouille n’a qu’une façon de se déplacer : A saute par-dessus B et atterrit sur le symétrique de A par rapport à B, c’est-à-dire **2B − A**. B ne bouge pas.

Le but est de faire **au plus 3n sauts au total** pour que toutes les grenouilles se retrouvent sur le bord de l’enveloppe convexe, sans jamais sortir de l’étang. On peut imaginer l’enveloppe convexe comme un élastique tendu autour de toutes les grenouilles : chacune doit toucher l’élastique.

L’entrée donne le nombre de tests puis, pour chacun, le nombre de grenouilles et leurs coordonnées initiales. La sortie donne le nombre de sauts puis, pour chaque saut, une paire de numéros `i j` : la grenouille i saute par-dessus la grenouille j.

Au début, j’avais mal compris deux points :

- 3n est la limite pour **l’ensemble** des grenouilles, et non 3 sauts par grenouille.
- La sortie contient les **numéros des grenouilles**, et non les coordonnées de départ et d’arrivée.

## Ma première idée

Ma première question était : comment savoir qu’un polygone n’est pas convexe ? Intuitivement, si un point est enfermé à l’intérieur, la condition n’est pas remplie. Mais comment l’exprimer sous forme d’algorithme ?

J’ai ensuite découvert le **produit vectoriel**. Pour trois points consécutifs P, Q, R :

```
cross = (Qx − Px)(Ry − Qy) − (Qy − Py)(Rx − Qx)
```

Une valeur positive indique un virage à gauche, une valeur négative un virage à droite, et 0 signifie que les trois points sont alignés. On fait le tour du polygone : si l’on tourne toujours dans le même sens, il est convexe ; si l’on tourne tantôt à gauche, tantôt à droite, il est concave.

Mon idée était donc de vérifier tour à tour chaque triplet de points voisins. Si le sens n’était pas cohérent, la grenouille sautait par-dessus le point le plus proche ; en cas d’échec, par-dessus le plus éloigné, avec une nouvelle vérification après chaque saut.

## Pourquoi cela ne marche pas

1. **L’entrée est un simple ensemble de points, pas un polygone.** Les numéros ne sont que les noms des grenouilles, pas l’ordre des sommets : calculer les produits vectoriels dans cet ordre n’a pas de sens.
2. **Réparer un endroit peut en abîmer un autre.** Quand une grenouille saute vers l’extérieur, une autre qui était sur le bord peut se retrouver enfermée.
3. **Le nombre de sauts n’est pas garanti.** À force de sauter et de vérifier, rien ne dit que l’on s’arrête un jour, et encore moins en 3n sauts.

Je cherchais toujours comment repérer un défaut puis le corriger, alors que la solution officielle se demande comment construire directement une forme forcément convexe. C’est là le plus grand écart entre mon approche et la sienne.

## Comment fonctionne la solution officielle

**Étape 1 : choisir un point O qui ne bouge pas.** On prend la grenouille la plus à gauche : vues depuis O, les directions de toutes les autres tiennent ainsi dans un angle de 180°.

**Étape 2 : trier.** On range les autres grenouilles autour de O dans le sens inverse des aiguilles d’une montre et on les note A0, A1, A2… C’est encore le produit vectoriel qui sert ici, mais son rôle a changé : il ne vérifie plus une forme, il trie.

**Étape 3 : faire de A0 la coureuse f.** Pour chaque grenouille suivante i, on effectue trois sauts :

```cpp
jump(f, o);   // f saute par-dessus O
jump(f, i);   // f saute par-dessus la grenouille i
jump(i, f);   // la grenouille i saute par-dessus f, puis ne bouge plus
```

### Les deux premiers sauts : f subit une translation

Prenons O comme origine, avec f à la position B :

- elle saute par-dessus O et arrive en −B
- elle saute ensuite par-dessus Ai et arrive en 2Ai − (−B) = B + 2Ai

Ensemble, les deux symétries forment une **translation de 2Ai**, dans la direction de O vers Ai.

Comme les Ai sont triés par angle, f avance à chaque tour dans une direction un peu plus à gauche que la précédente (ou identique). Elle tourne toujours à gauche, et le chemin qu’elle trace est donc naturellement convexe. Voilà pourquoi il faut d’abord trier.

### Le troisième saut : placer la grenouille i sur un côté

Soit Bi le point atteint par f à ce tour. La grenouille i saute par-dessus et atterrit en 2Bi − Ai.

En agrandissant deux fois le chemin de f à partir de O, on obtient un polygone convexe plus grand, de sommets Ci = 2Bi. Comme f avance de 2Ai à chaque tour, le côté correspondant du grand polygone vaut 4Ai. La grenouille i atterrit en Ci − Ai, c’est-à-dire aux 3/4 de ce côté.

À la fin :

- O est un sommet du grand polygone
- chacune des autres grenouilles est sur un côté
- f s’arrête au milieu du segment qui relie le dernier sommet à O

Toutes les grenouilles sont sur le bord d’un même polygone convexe : la condition est forcément remplie.

### Le nombre de sauts suffit tout juste

O ne bouge pas et f est la coureuse. Chacune des n − 2 autres grenouilles demande 3 sauts, soit au total 3(n − 2) = **3n − 6** sauts.

## Pourquoi le C++

Je pensais d’abord utiliser le C avec des tableaux alloués dynamiquement, puis la STL du C++ m’a paru mieux adaptée :

- un `struct` représente un point, un `vector` contient tous les points et un `pair` note qui saute par-dessus qui
- `vector` gère lui-même la mémoire, sans libération manuelle
- `sort` accepte directement une règle de comparaison écrite avec le produit vectoriel
- l’exécution est rapide, ce qui convient à des données où n atteint 10⁵

Les listes de Python permettraient d’écrire la même logique, mais le tri par produit vectoriel serait plus lent.

Le programme est découpé en quelques fonctions :

| Fonction | Rôle |
|---|---|
| `cross` | Calcule le produit vectoriel, pour trier par angle |
| `findO` | Trouve la grenouille la plus à gauche, O |
| `jump` | Met à jour les coordonnées et enregistre le saut |
| `solve` | Trie, puis effectue trois sauts par tour |

Voici la partie centrale :

```cpp
// tri autour de O, dans le sens inverse des aiguilles d'une montre
sort(rest.begin(), rest.end(), [&](int a, int b) {
    return cross(O, points[a], points[b]) > 0;
});
// A = grenouilles confondues avec O + rest trié
A.insert(A.end(), rest.begin(), rest.end());

int f = A[0];                      // la coureuse
for (int k = 1; k < (int)A.size(); k++) {
    int i = A[k];
    jump(f, o);
    jump(f, i);
    jump(i, f);
}
```

## Ce que j’en retiens

- **Bien lire l’énoncé d’abord.** Nombre total de sauts ou nombre par grenouille, numéros ou coordonnées : une erreur sur ces détails fausse tout le raisonnement qui suit.
- **Un problème de construction ne se résout pas forcément en vérifiant puis en corrigeant.** On peut raisonner à l’envers : quelle forme est sûrement correcte, et comment la construire directement ?
- **Une astuce à garder :** des vecteurs triés par angle, puis mis bout à bout, donnent une forme convexe.

Cette fois, mon idée était encore loin de la solution officielle. J’espère m’en approcher davantage la prochaine fois.

## Références

- [Énoncé : Codeforces 2299N](https://codeforces.com/contest/2299/problem/N)
- [Solutions officielles du SWERC (PDF)](https://swerc.eu/2026/analysis.pdf)
