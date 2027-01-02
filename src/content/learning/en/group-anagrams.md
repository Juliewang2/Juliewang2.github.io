---
title: "Group Anagrams: design the key and value before coding"
date: 2027-01-02T12:00:00Z
description: "I knew I needed a hash table, yet got stuck halfway. What went wrong, and three questions to answer before writing any code."
---

Problem: [LeetCode 49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)

Given an array of strings `strs`, put the anagrams (words with the same letters in a different order) into the same group. The groups can be returned in any order.

```
Input:  ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
```

## Why I could not solve it

I knew I needed a hash table, but I started coding before thinking it through. This is what I wrote:

```cpp
unordered_map<vector<string>, int> map;
vector<string>& group;
for (int i = 0; i < strs.size(); i++) {
    group[i] = strs[i];
    for (int k = 0; k < group[i].size(); k++) {
        if (group)      // this is where I got stuck
    }
}
```

### Mistake 1: not knowing what I wanted to get (the value)

What I wanted was **a group of words**, so the value should have been `vector<string>`. Instead I put it in the key's place and made the value an `int`, without being clear myself about what that `int` meant.

### Mistake 2: not knowing what makes words belong together (the key)

Words in the same group need **a label in common**. I had not found that label, so all I could do was go through the letters one by one in the inner loop. When I reached the `if`, I did not know what to compare.

### Mistake 3: not knowing where the output comes from

The output is a `vector<vector<string>>`, that is, many groups of words. Had I noticed this first, I could have worked backwards: each group is one value of the hash table, and collecting all the values gives the answer.

**In short: the problem was not that I could not use a hash table, but that I had not designed the key, the value and the output before starting.**

## The right approach

| Question | Answer |
|---|---|
| What do I want to get? (value) | A group of words: `vector<string>` |
| What makes them a group? (key) | The word with its letters sorted: `string` |
| How do I produce the output? | Collect all the values: `vector<vector<string>>` |

Anagrams have exactly the same letters, so **they are always identical once sorted**:

| Words | Sorted (key) |
|---|---|
| eat, tea, ate | `aet` |
| tan, nat | `ant` |
| bat | `abt` |

Steps:

1. Go through the words; copy each one and sort the copy to get the key
2. Put the original word into `groups[key]`
3. Put all the values into `result` and return it

There is no need to compare words in pairs: words with the same key end up in the same group automatically.

## The code

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;   // sorted string -> group of words

        for (int i = 0; i < strs.size(); i++) {
            string key = strs[i];             // make a copy, leave the original word unchanged
            sort(key.begin(), key.end());     // "eat" -> "aet"
            groups[key].push_back(strs[i]);   // put it in the matching group
        }

        vector<vector<string>> result;
        for (auto& p : groups) {
            result.push_back(p.second);       // p.first is the key, p.second is the value
        }
        return result;
    }
};
```

### Syntax to remember

- `vector<string>& group;` does not compile: a reference must be bound to a variable when it is declared.
- With an empty `vector`, you cannot write `group[i] = ...` directly; use `push_back`.
- If `groups[key]` does not exist, an empty `vector` is created automatically, so `push_back` can be called straight away.

## Complexity

With n words, the longest of length k:

- Time: O(n · k log k) on average, mostly spent sorting each word
- Space: O(n · k), to store all the words and keys

## Three questions to answer before writing a hash table

1. **What do I want to get?** → decides the value
2. **What do I use to find it, or to group things together?** → decides the key
3. **What type is the output, and how do I get it from the hash table?** → decides the last step

Only start coding once all three have an answer.

Looking back at the problems I have solved with these three questions:

| Problem | key | value | Where the output comes from |
|---|---|---|---|
| Two Sum | the number | its index | find the number needed, return both indices |
| Valid Anagram | the letter | how many times it appears | check that everything is 0 |
| Group Anagrams | the sorted string | a group of words | collect all the values |
