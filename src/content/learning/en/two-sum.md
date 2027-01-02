---
title: "Two Sum: remembering what I have seen with a hash table"
date: 2027-01-02
description: "From brute force with two nested loops to a hash table and a single pass: trading space for time."
---

Problem: [LeetCode 1. Two Sum](https://leetcode.com/problems/two-sum/) (Easy)

Given an array of integers `nums` and a value `target`, find the two numbers that add up to `target` and return their **indices**. There is guaranteed to be exactly one answer, and the same element cannot be used twice.

```
Input:  nums = [2,7,11,15], target = 9
Output: [0,1]        because nums[0] + nums[1] = 2 + 7 = 9
```

## Approach 1: brute force

Use two nested loops to check whether each pair of numbers adds up to `target`.

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        int n = nums.size();
        for (int i = 0; i < n - 1; i++) {
            for (int j = i + 1; j < n; j++) {   // start at i+1 so the same element is never used twice
                if (nums[i] + nums[j] == target) {
                    return {i, j};
                }
            }
        }
        return {};
    }
};
```

**Advantage**: it is easy to think of and needs no extra space.

**Drawbacks**:

- **Slow**: the time complexity is O(n²). With n = 10⁴, it can take about 50 million comparisons.
- **Repeated work**: once `nums[i]` is fixed, the number to look for is already known, `target - nums[i]`. Yet we search through the array again every time, and never record the numbers already seen.

## Approach 2: hash table

Record the numbers already seen in a hash table: **the key is the value, and the stored value is its index**. At each number, look up directly: has the other number I need already appeared?

```cpp
class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> seen;       // value -> index
        int n = nums.size();
        for (int i = 0; i < n; i++) {
            int need = target - nums[i];    // the other number we need
            if (seen.count(need)) {
                return {seen[need], i};
            }
            seen[nums[i]] = i;              // look up first, then store
        }
        return {};
    }
};
```

Take `nums = [3,2,4]` and `target = 6`:

| i | nums[i] | need | In the table? | Table afterwards |
|---|---|---|---|---|
| 0 | 3 | 3 | no | {3→0} |
| 1 | 2 | 4 | no | {3→0, 2→1} |
| 2 | 4 | 2 | yes, index 1 | return `[1,2]` |

**Gain in complexity**: a hash table lookup takes O(1) on average and a single loop is enough, so the average time drops from O(n²) to **O(n)**.

**Gain in method**:

- Finding two numbers becomes looking up one number, with no need to enumerate every pair.
- Every number seen is recorded, so no work is repeated.
- The array is read only once, and the function returns as soon as it finds the answer.

**Cost**: O(n) extra space. In other words, we **trade space for time**.

### Watch out

- **Look up first, then store.** In the example above, at i = 0 the number needed is also 3. Storing it first would make it find itself and wrongly return `[0,0]`.
- **Do not reverse the direction.** `seen[value]` gives an index; to get a value from an index, use `nums[index]`.
- **Use `count` to test whether a key exists.** Writing `seen[need]` directly inserts the key if it is missing.

## Comparison

| | Brute force | Hash table |
|---|---|---|
| Time complexity | O(n²) | **O(n)** on average |
| Extra space | **O(1)** | O(n) |
| Loops | two, nested | one |
| Finding the other number | compare one by one | look it up directly |

With very little data, either works; with a lot of data, choose the hash table.

## Why I chose C++

- **The STL is convenient**: `vector` and `unordered_map` are ready to use. The C standard library has no hash table, so I would have to write my own.
- **Automatic memory management**: containers release their memory when they are no longer used, with no manual `free`.
- **Speed**: C++ is a compiled language and usually runs faster than Python.
- **Explicit types**: `unordered_map<int, int>` states the types of the key and the value directly.

Python's `dict` can implement the same idea with shorter code. What matters most for speed is the **algorithm**: going from O(n²) to O(n) counts for more than changing language.

## What I take away

When I keep asking "has this number appeared before, and where?", I should think of a hash table.
