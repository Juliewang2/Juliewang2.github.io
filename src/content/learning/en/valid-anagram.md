---
title: "Valid Anagram: turning letters into array indices"
date: 2027-01-01T12:00:00Z
description: "A LeetCode counting problem: why 26 slots are enough, and c - 'a', the part where I was stuck the longest."
---

## The problem

[LeetCode - Valid Anagram](https://leetcode.com/problems/valid-anagram/)

Given two strings s and t containing only lowercase letters, decide whether t is an anagram of s: it must use the same letters, each the same number of times, but the order may differ.

- `"anagram"` and `"nagaram"` → `true`
- `"rat"` and `"car"` → `false`

## What it tests

1. **Translating the problem into counting.** Order does not matter; only the number of times each letter appears does. Once you see this, most of the problem is solved.
2. **Choosing the right data structure.** Counting usually suggests a hash table. But there are only 26 lowercase letters here, so an array of length 26 is enough, and it is both faster and simpler.
3. **Turning a letter into an array index.** That is `c - 'a'`.

## The clever parts

### First trick: `c - 'a'`

This is where I was stuck the longest.

Inside a computer, characters are really numbers: `'a'` is 97, `'b'` is 98 and `'z'` is 122. Array slots, however, are numbered from 0. Subtracting `'a'` measures how far the letter is from a:

| Letter | Number | Minus 97 | Slot |
|---|---|---|---|
| `'a'` | 97 | 0 | slot 0 |
| `'b'` | 98 | 1 | slot 1 |
| `'z'` | 122 | 25 | slot 25 |

Every letter gets its own slot, which can be reached directly without any searching.

Here `c` is a variable holding the character being read, while `'a'`, in single quotes, is always the letter a.

### Second trick: add, then subtract, with a single array

The most direct approach is to build one array for s and one for t, then compare them slot by slot. A neater way uses only one:

- go through s and add 1 to the matching slot, like putting letters into a box
- go through t and subtract 1 from the matching slot, like taking letters out of the box

If every slot is 0 at the end, everything that was put in has been taken out, so the two strings have exactly the same letters.

### Third trick: compare the lengths first

Strings of different lengths cannot be anagrams, so we can return `false` immediately without counting.

## The code

```cpp
bool isAnagram(string s, string t) {
    if (s.size() != t.size()) return false;

    int count[26] = {0};                     // 26 slots, all starting at 0

    for (char c : s) count[c - 'a'] += 1;    // put in
    for (char c : t) count[c - 'a'] -= 1;    // take out

    for (int x : count) {
        if (x != 0) return false;            // one mismatch is enough
    }
    return true;                             // only conclude after checking every slot
}
```

Two easy mistakes:

- In `int count[26] = {0};`, do not forget `= {0}`, otherwise the array holds indeterminate values.
- `return true` must be outside the loop, otherwise the function concludes after looking at the first slot only.

## Complexity

| Approach | Time | Notes |
|---|---|---|
| Sort, then compare | O(n log n) | The easiest to think of, but needs sorting |
| Count in an array | O(n) | Each character is read once; the extra space is fixed at 26 |

If the characters are not limited to the 26 lowercase letters, for example with Unicode characters, the array should be replaced by a hash table (`unordered_map`). The idea stays the same.

## What I take away

- When order does not matter and only quantities do, think of counting.
- When there are only lowercase letters, think of an array of length 26 and `c - 'a'`.
- To check that two sets of counts are equal, add one and subtract the other, then see whether everything returns to zero.
