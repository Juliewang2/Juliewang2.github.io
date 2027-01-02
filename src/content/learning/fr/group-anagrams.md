---
title: "Group Anagrams : concevoir la clé et la valeur avant de coder"
date: 2027-01-02T12:00:00Z
description: "Je savais qu’il fallait une table de hachage, mais je suis restée bloquée en cours de route. Retour sur mes erreurs, et trois questions à se poser avant d’écrire du code."
---

Problème : [LeetCode 49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)

On donne un tableau de chaînes `strs`. Il faut réunir dans un même groupe les anagrammes, c’est-à-dire les mots formés des mêmes lettres dans un ordre différent. L’ordre du résultat est libre.

```
Entrée : ["eat","tea","tan","ate","nat","bat"]
Sortie : [["bat"],["nat","tan"],["ate","eat","tea"]]
```

## Pourquoi je n’ai pas trouvé

Je savais qu’il fallait une table de hachage, mais j’ai commencé à coder sans avoir les idées claires. Voici ce que j’avais écrit :

```cpp
unordered_map<vector<string>, int> map;
vector<string>& group;
for (int i = 0; i < strs.size(); i++) {
    group[i] = strs[i];
    for (int k = 0; k < group[i].size(); k++) {
        if (group)      // c'est ici que je suis restée bloquée
    }
}
```

### Première erreur : ne pas savoir ce que je voulais obtenir (la valeur)

Je voulais obtenir **un groupe de mots** : la valeur devait donc être un `vector<string>`. Or je l’ai mis à la place de la clé, et j’ai choisi un `int` comme valeur, sans savoir moi-même ce que cet `int` représentait.

### Deuxième erreur : ne pas savoir ce qui réunit les mots (la clé)

Les mots d’un même groupe ont besoin d’une **étiquette commune**. Je ne l’avais pas trouvée, et je ne pouvais donc que parcourir les lettres une à une dans la boucle intérieure. Arrivée au `if`, je ne savais pas quoi comparer.

### Troisième erreur : ne pas savoir d’où vient la sortie

La sortie est un `vector<vector<string>>`, c’est-à-dire plusieurs groupes de mots. En le remarquant d’abord, j’aurais pu raisonner à rebours : chaque groupe est une valeur de la table de hachage, et il suffit de rassembler toutes les valeurs pour obtenir la réponse.

**En résumé : je savais utiliser une table de hachage, mais je n’avais pas conçu la clé, la valeur et la sortie avant de commencer.**

## La bonne approche

| Question | Réponse |
|---|---|
| Qu’est-ce que je veux obtenir ? (valeur) | Un groupe de mots : `vector<string>` |
| Qu’est-ce qui en fait un groupe ? (clé) | Le mot avec ses lettres triées : `string` |
| Comment produire la sortie ? | Rassembler toutes les valeurs : `vector<vector<string>>` |

Les anagrammes ont exactement les mêmes lettres : **une fois triées, elles sont forcément identiques** :

| Mots | Après le tri (clé) |
|---|---|
| eat, tea, ate | `aet` |
| tan, nat | `ant` |
| bat | `abt` |

Étapes :

1. Parcourir les mots, copier chacun d’eux et trier la copie pour obtenir la clé
2. Ajouter le mot d’origine à `groups[key]`
3. Mettre toutes les valeurs dans `result`, puis le renvoyer

Inutile de comparer les mots deux à deux : ceux qui ont la même clé se retrouvent automatiquement dans le même groupe.

## Le code

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;   // chaîne triée -> groupe de mots

        for (int i = 0; i < strs.size(); i++) {
            string key = strs[i];             // on copie, sans modifier le mot d'origine
            sort(key.begin(), key.end());     // "eat" -> "aet"
            groups[key].push_back(strs[i]);   // on ajoute au groupe correspondant
        }

        vector<vector<string>> result;
        for (auto& p : groups) {
            result.push_back(p.second);       // p.first est la clé, p.second la valeur
        }
        return result;
    }
};
```

### Points de syntaxe à retenir

- `vector<string>& group;` ne compile pas : une référence doit être liée à une variable dès sa déclaration.
- Avec un `vector` vide, on ne peut pas écrire directement `group[i] = ...` ; il faut utiliser `push_back`.
- Si `groups[key]` n’existe pas, un `vector` vide est créé automatiquement : on peut donc appeler `push_back` tout de suite.

## Complexité

Avec n mots, dont le plus long a une longueur k :

- Temps : O(n · k log k) en moyenne, surtout pour trier chaque mot
- Espace : O(n · k), pour stocker tous les mots et toutes les clés

## Trois questions avant d’écrire une table de hachage

1. **Qu’est-ce que je veux obtenir ?** → détermine la valeur
2. **Qu’est-ce qui me permet de le retrouver, ou de regrouper les éléments ?** → détermine la clé
3. **Quel est le type de la sortie, et comment l’obtenir à partir de la table ?** → détermine la dernière étape

On ne commence à coder que lorsque les trois ont une réponse.

Voici les problèmes déjà résolus, revus à travers ces trois questions :

| Problème | Clé | Valeur | D’où vient la sortie |
|---|---|---|---|
| Two Sum | le nombre | son indice | trouver le nombre recherché, renvoyer les deux indices |
| Valid Anagram | la lettre | son nombre d’apparitions | vérifier que tout vaut 0 |
| Group Anagrams | la chaîne triée | un groupe de mots | rassembler toutes les valeurs |
