---
title: "Group Anagrams：动手之前，先设计 key 和 value"
date: 2027-01-02T12:00:00Z
description: "我知道要用哈希表，却写到一半卡住了。复盘错因，以及下次动手前要先回答的三个问题。"
---

题目：[LeetCode 49. Group Anagrams](https://leetcode.com/problems/group-anagrams/)

给一个字符串数组 `strs`，把字母异位词（字母相同、顺序不同的单词）分到同一组，顺序任意。

```
输入：["eat","tea","tan","ate","nat","bat"]
输出：[["bat"],["nat","tan"],["ate","eat","tea"]]
```

## 我为什么没想出来

我知道要用哈希表，但没有想清楚就开始写代码。当时写的是：

```cpp
unordered_map<vector<string>, int> map;
vector<string>& group;
for (int i = 0; i < strs.size(); i++) {
    group[i] = strs[i];
    for (int k = 0; k < group[i].size(); k++) {
        if (group)      // 写到这里卡住了
    }
}
```

### 错因一：没明确我想得到什么（value）

我想得到的是**一组单词**，所以 value 应该是 `vector<string>`。但我把它放在了 key 的位置，value 写成了 `int`，而这个 `int` 表示什么，我自己也没想清楚。

### 错因二：没明确凭什么分到一组（key）

同一组单词需要一个**共同的标签**。我没有找到这个标签，所以只能在内层循环里逐个看字母，写到 `if` 时不知道该比较什么。

### 错因三：没明确输出怎么来

输出是 `vector<vector<string>>`，也就是很多组单词。如果先看清楚这一点，就能倒推出：每一组就是哈希表的一个 value，最后把所有 value 收集起来就是答案。

**总结：不是不会用哈希表，而是动手之前没有先设计 key、value 和输出。**

## 正确思路

| 问题 | 答案 |
|---|---|
| 我想得到什么？（value） | 一组单词：`vector<string>` |
| 凭什么是一组？（key） | 字母排序后的字符串：`string` |
| 怎么输出？ | 收集所有的 value：`vector<vector<string>>` |

异位词的字母完全相同，所以**排序之后一定一样**：

| 单词 | 排序后（key） |
|---|---|
| eat、tea、ate | `aet` |
| tan、nat | `ant` |
| bat | `abt` |

步骤：

1. 遍历每个单词，复制一份并排序，得到 key
2. 把原来的单词放进 `groups[key]`
3. 把所有 value 放进 `result`，返回

不需要两两比较单词，key 相同就会自动分到一组。

## 代码

```cpp
class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        unordered_map<string, vector<string>> groups;   // 排序后的字符串 -> 一组单词

        for (int i = 0; i < strs.size(); i++) {
            string key = strs[i];             // 复制一份，不改原单词
            sort(key.begin(), key.end());     // "eat" -> "aet"
            groups[key].push_back(strs[i]);   // 放进对应的组
        }

        vector<vector<string>> result;
        for (auto& p : groups) {
            result.push_back(p.second);       // p.first 是 key，p.second 是 value
        }
        return result;
    }
};
```

### 语法上要记住的

- `vector<string>& group;` 不能编译，引用声明时必须绑定一个变量。
- 空的 `vector` 不能直接写 `group[i] = ...`，要用 `push_back`。
- `groups[key]` 不存在时会自动创建一个空的 `vector`，所以可以直接 `push_back`。

## 复杂度

设有 n 个单词，最长的长度是 k：

- 时间：平均 O(n · k log k)，主要花在给每个单词排序
- 空间：O(n · k)，用来存所有单词和 key

## 下次写哈希表之前，先回答三个问题

1. **我想得到什么？** → 决定 value
2. **我凭什么找到它，或者凭什么归为一类？** → 决定 key
3. **输出是什么类型，怎么从哈希表得到它？** → 决定最后一步

三个都能回答，再开始写代码。

用这三个问题回头看做过的题：

| 题目 | key | value | 输出怎么来 |
|---|---|---|---|
| Two Sum | 数值 | 下标 | 查到需要的数，返回两个下标 |
| Valid Anagram | 字母 | 出现次数 | 检查是否全部为 0 |
| Group Anagrams | 排序后的字符串 | 一组单词 | 收集所有 value |
