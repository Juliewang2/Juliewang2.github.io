---
title: "Two Sum : mémoriser les nombres déjà vus avec une table de hachage"
date: 2027-01-02
description: "De la force brute avec deux boucles imbriquées à une table de hachage et un seul parcours : échanger de l’espace contre du temps."
---

Problème : [LeetCode 1. Two Sum](https://leetcode.com/problems/two-sum/) (Easy)

On donne un tableau d’entiers `nums` et une valeur cible `target`. Il faut trouver les deux nombres dont la somme vaut `target` et renvoyer leurs **indices**. L’énoncé garantit qu’il existe une seule réponse, et un même élément ne peut pas servir deux fois.

```
Entrée : nums = [2,7,11,15], target = 9
Sortie : [0,1]        car nums[0] + nums[1] = 2 + 7 = 9
```

## Première approche : la force brute

Deux boucles imbriquées vérifient, pour chaque paire de nombres, si leur somme vaut `target`.

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        int n = nums.size();
        for (int i = 0; i < n - 1; i++) {
            for (int j = i + 1; j < n; j++) {   // on part de i+1 pour ne pas réutiliser le même élément
                if (nums[i] + nums[j] == target) {
                    return {i, j};
                }
            }
        }
        return {};
    }
};
```

**Avantage** : l’idée vient facilement et ne demande pas d’espace supplémentaire.

**Inconvénients** :

- **Lenteur** : la complexité en temps est en O(n²). Pour n = 10⁴, il faut jusqu’à 50 millions de comparaisons environ.
- **Travail répété** : une fois `nums[i]` fixé, on connaît déjà le nombre à chercher, `target - nums[i]`. Pourtant, on reparcourt le tableau à chaque fois, sans garder trace des nombres déjà vus.

## Deuxième approche : la table de hachage

On note les nombres déjà vus dans une table de hachage : **la clé est le nombre, la valeur associée est son indice**. Pour chaque nombre, on demande directement à la table si l’autre nombre dont on a besoin est déjà apparu.

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;       // nombre -> indice
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            int need = target - nums[i];    // l'autre nombre recherché
            if (seen.count(need)) {
                return {seen[need], i};
            }
            seen[nums[i]] = i;              // chercher d'abord, enregistrer ensuite
        }
        return {};
    }
};
```

Prenons `nums = [3,2,4]` et `target = 6` :

| i | nums[i] | need | Dans la table ? | Table ensuite |
|---|---|---|---|---|
| 0 | 3 | 3 | non | {3→0} |
| 1 | 2 | 4 | non | {3→0, 2→1} |
| 2 | 4 | 2 | oui, indice 1 | on renvoie `[1,2]` |

**Gain en complexité** : une recherche dans la table prend en moyenne O(1) et une seule boucle suffit. Le temps moyen passe donc de O(n²) à **O(n)**.

**Gain dans la méthode** :

- Au lieu de chercher deux nombres, on n’en cherche plus qu’un, sans énumérer toutes les paires.
- Tous les nombres vus sont mémorisés : aucun travail n’est répété.
- On ne parcourt le tableau qu’une fois et on s’arrête dès que la réponse est trouvée.

**Contrepartie** : il faut O(n) d’espace supplémentaire. Autrement dit, on **échange de l’espace contre du temps**.

### Points d’attention

- **Chercher d’abord, enregistrer ensuite.** Dans l’exemple ci-dessus, pour i = 0, le nombre recherché est aussi 3. En l’enregistrant d’abord, il se trouverait lui-même et on renverrait `[0,0]` par erreur.
- **Ne pas inverser le sens.** `seen[nombre]` donne un indice ; pour obtenir un nombre à partir d’un indice, il faut `nums[indice]`.
- **Utiliser `count` pour tester la présence d’une clé.** Écrire directement `seen[need]` insère la clé si elle n’existe pas.

## Comparaison

| | Force brute | Table de hachage |
|---|---|---|
| Complexité en temps | O(n²) | **O(n)** en moyenne |
| Espace supplémentaire | **O(1)** | O(n) |
| Boucles | deux, imbriquées | une |
| Trouver l’autre nombre | comparaison un par un | recherche directe |

Avec très peu de données, les deux conviennent ; avec beaucoup de données, mieux vaut la table de hachage.

## Pourquoi le C++

- **La STL est pratique** : `vector` et `unordered_map` sont prêts à l’emploi. La bibliothèque standard du C n’a pas de table de hachage, il faudrait l’écrire soi-même.
- **La mémoire est gérée automatiquement** : les conteneurs se libèrent d’eux-mêmes après usage, sans `free` manuel.
- **L’exécution est rapide** : le C++ est un langage compilé, généralement plus rapide que Python.
- **Les types sont explicites** : `unordered_map<int, int>` indique directement le type de la clé et celui de la valeur.

Le `dict` de Python permet d’appliquer la même idée avec un code plus court. Ce qui détermine d’abord la vitesse, c’est l’**algorithme** : passer de O(n²) à O(n) compte davantage que changer de langage.

## Ce que j’en retiens

Dès que je me demande sans cesse si un nombre est déjà apparu, et à quel endroit, je dois penser à une table de hachage.
