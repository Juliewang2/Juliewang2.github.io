---
title: "Valid Anagram : transformer les lettres en indices de tableau"
date: 2027-01-01T12:00:00Z
description: "Un problème de comptage sur LeetCode : pourquoi 26 cases suffisent, et l’expression c - 'a', qui m’a posé le plus de difficultés."
---

## L’énoncé

[LeetCode - Valid Anagram](https://leetcode.com/problems/valid-anagram/)

On donne deux chaînes s et t composées uniquement de lettres minuscules. Il faut dire si t est une anagramme de s, c’est-à-dire si elle utilise les mêmes lettres, chacune le même nombre de fois, l’ordre pouvant être différent.

- `"anagram"` et `"nagaram"` → `true`
- `"rat"` et `"car"` → `false`

## Ce que le problème évalue

1. **Ramener le problème à un comptage.** L’ordre n’a pas d’importance, seul compte le nombre d’apparitions de chaque lettre. Une fois qu’on l’a vu, le plus gros du travail est fait.
2. **Choisir la bonne structure de données.** Pour compter, on pense souvent à une table de hachage. Mais il n’y a ici que 26 lettres minuscules : un tableau de longueur 26 suffit, et c’est plus rapide et plus simple.
3. **Transformer une lettre en indice de tableau.** C’est le rôle de `c - 'a'`.

## Les astuces

### Première astuce : `c - 'a'`

C’est le point qui m’a bloquée le plus longtemps.

Pour l’ordinateur, les caractères sont en fait des nombres : `'a'` vaut 97, `'b'` vaut 98 et `'z'` vaut 122. Or les cases d’un tableau sont numérotées à partir de 0. Soustraire `'a'` revient à mesurer la distance entre la lettre et a :

| Lettre | Nombre | Moins 97 | Case |
|---|---|---|---|
| `'a'` | 97 | 0 | case 0 |
| `'b'` | 98 | 1 | case 1 |
| `'z'` | 122 | 25 | case 25 |

Chaque lettre a ainsi sa propre case, accessible directement, sans recherche.

Ici, `c` est une variable qui contient le caractère en cours de lecture, tandis que `'a'`, entre guillemets simples, désigne toujours la lettre a.

### Deuxième astuce : ajouter puis retirer, avec un seul tableau

La méthode la plus directe consiste à créer un tableau pour s et un autre pour t, puis à les comparer case par case. Il est plus astucieux de n’en utiliser qu’un :

- on parcourt s en ajoutant 1 à la case correspondante, comme si l’on mettait des lettres dans une boîte
- on parcourt t en retirant 1 à la case correspondante, comme si l’on sortait des lettres de la boîte

Si toutes les cases valent 0 à la fin, tout ce qui a été mis dans la boîte en est ressorti : les deux chaînes ont exactement les mêmes lettres.

### Troisième astuce : comparer d’abord les longueurs

Deux chaînes de longueurs différentes ne peuvent pas être des anagrammes : on peut renvoyer `false` tout de suite, sans rien compter.

## Le code

```cpp
bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;

    int count[26] = {0};                     // 26 cases, toutes à 0 au départ

    for (char c : s) count[c - 'a'] += 1;    // on met dans la boîte
    for (char c : t) count[c - 'a'] -= 1;    // on sort de la boîte

    for (int x : count) {
        if (x != 0) return false;            // un seul écart suffit
    }
    return true;                             // on ne conclut qu'après avoir tout vérifié
}
```

Deux erreurs faciles à commettre :

- Dans `int count[26] = {0};`, il ne faut pas oublier `= {0}`, sinon le tableau contient des valeurs indéterminées.
- `return true` doit être placé hors de la boucle, sinon la fonction conclut après avoir regardé la première case seulement.

## Complexité

| Méthode | Temps | Remarques |
|---|---|---|
| Trier, puis comparer | O(n log n) | La plus intuitive, mais il faut trier |
| Compter dans un tableau | O(n) | Chaque caractère est lu une seule fois ; l’espace supplémentaire est fixé à 26 |

Si les caractères ne se limitent pas aux 26 lettres minuscules, par exemple avec de l’Unicode, il faut remplacer le tableau par une table de hachage (`unordered_map`). L’idée reste la même.

## Ce que j’en retiens

- Quand l’ordre n’a pas d’importance et que seules les quantités comptent, penser au comptage.
- Quand il n’y a que des lettres minuscules, penser à un tableau de longueur 26 et à `c - 'a'`.
- Pour vérifier que deux séries de quantités sont égales, on peut ajouter l’une, retirer l’autre et regarder si tout revient à zéro.
