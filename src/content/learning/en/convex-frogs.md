---
title: "Convex Frogs: what a 3500-rated problem taught me"
date: 2027-01-01
description: "From misreading the problem, to an idea that went the wrong way, to understanding the official solution."
---

I recently studied an ICPC problem rated 3500: [Convex Frogs](https://codeforces.com/contest/2299/problem/N).

Before thinking about a solution, I spent a lot of time just understanding the problem. When I finally compared my idea with the official solution, there was still a gap. This post records how I thought about it, where I went wrong, and how I came to understand the official solution.

## What the problem says

There is a square pond with side 2·10¹⁸ and, at its centre, a small square with side 2·10⁶. All n frogs start inside the small square. The pond's area is 10²⁴ times that of the small square, so the frogs have a huge amount of room.

A frog can only move in one way: A jumps over B and lands on the reflection of A through B, that is **2B − A**. B does not move.

The goal is to use **at most 3n jumps in total** so that every frog ends up on the boundary of the convex hull, without ever leaving the pond. You can picture the convex hull as a rubber band stretched around all the frogs and pulled tight: every frog must touch the band.

The input is the number of test cases and, for each one, the number of frogs and their starting coordinates. The output is the number of jumps, then a pair of indices `i j` for each jump, meaning that frog i jumps over frog j.

I misunderstood two things at first:

- 3n is the limit for all frogs **together**, not 3 jumps per frog.
- The output uses the frogs' **indices**, not the start and end coordinates of each move.

## My first idea

My first question was: how do I tell that a polygon is not convex? Intuitively, if a point is enclosed inside the shape, the condition fails. But how do I express that as an algorithm?

Then I learned about the **cross product**. For three consecutive points P, Q, R:

```
cross = (Qx − Px)(Ry − Qy) − (Qy − Py)(Rx − Qx)
```

A positive value means a left turn, a negative value means a right turn, and 0 means the three points are collinear. Walk once around the polygon: if it always turns the same way, it is convex; if it turns both left and right, it is concave.

So my idea was to check every three neighbouring points in turn. When the direction was inconsistent, I would make that frog jump over its nearest point; if that failed, over the farthest one, checking everything again after each jump.

## Why this does not work

1. **The input is just a set of points, not a polygon.** The indices are only the frogs' names, not the order of the vertices, so computing cross products in index order is meaningless.
2. **Fixing one place can break another.** Once a frog jumps out, a frog that was on the boundary may end up enclosed.
3. **The number of jumps is not bounded.** Jumping and checking over and over may never stop, let alone stay within 3n jumps.

I kept thinking about how to find a problem and patch it, while the official solution asks how to directly build a shape that is guaranteed to be convex. That was the biggest gap between my approach and the official one.

## How the official solution works

**Step 1: choose a point O that never moves.** Take the leftmost frog, so that the directions from O to all the other frogs fit within 180°.

**Step 2: sort.** Order the other frogs counterclockwise around O and call them A0, A1, A2… This uses the same cross product, but its role has changed from checking a shape to sorting.

**Step 3: make A0 the runner f.** For each following frog i, make three jumps:

```cpp
jump(f, o);   // f jumps over O
jump(f, i);   // f jumps over frog i
jump(i, f);   // frog i jumps over f, then never moves again
```

### The first two jumps: f is translated

Take O as the origin, with f at position B:

- it jumps over O and lands on −B
- it then jumps over Ai and lands on 2Ai − (−B) = B + 2Ai

Together, the two reflections are a **translation by 2Ai**, in the direction from O to Ai.

Since the Ai are sorted by angle, f moves in each round in a direction that is further left than in the previous one (or the same). It keeps turning left, so the path it traces is naturally convex. This is why the sorting must come first.

### The third jump: placing frog i on an edge

Let Bi be the point f reaches in this round. Frog i jumps over it and lands on 2Bi − Ai.

Scale the path of f by a factor of two from O, and you get a larger convex polygon with vertices Ci = 2Bi. Since f moves by 2Ai in each round, the matching edge of the large polygon is 4Ai. Frog i lands on Ci − Ai, which is 3/4 of the way along that edge.

In the end:

- O is a corner of the large polygon
- each of the other frogs is on its own edge
- f stops at the midpoint of the segment between the last vertex and O

All the frogs are on the boundary of the same convex polygon, so the condition is guaranteed.

### The number of jumps is just enough

O does not move and f is the runner. Each of the remaining n − 2 frogs costs 3 jumps, for a total of 3(n − 2) = **3n − 6**.

## Why I chose C++

I first wanted to use C with dynamically allocated arrays, then decided that the C++ STL was a better fit:

- a `struct` represents a point, a `vector` stores all the points, and a `pair` records who jumps over whom
- `vector` manages memory by itself, so nothing has to be freed by hand
- `sort` directly accepts a comparison rule written with the cross product
- it is fast, which suits inputs with n up to 10⁵

Python lists could implement the same logic, but sorting by cross product would be slower.

The program is split into a few functions:

| Function | Role |
|---|---|
| `cross` | Computes the cross product, used to sort by angle |
| `findO` | Finds the leftmost frog, O |
| `jump` | Updates the coordinates and records the jump |
| `solve` | Sorts, then makes three jumps per round |

Here is the core:

```cpp
// sort counterclockwise around O
sort(rest.begin(), rest.end(), [&](int a, int b) {
    return cross(O, points[a], points[b]) > 0;
});
// A = frogs at the same position as O + sorted rest
A.insert(A.end(), rest.begin(), rest.end());

int f = A[0];                      // the runner
for (int k = 1; k < (int)A.size(); k++) {
    int i = A[k];
    jump(f, o);
    jump(f, i);
    jump(i, f);
}
```

## What I take away

- **Read the problem precisely first.** Total jumps or jumps per frog, indices or coordinates: get these details wrong and every idea that follows is off.
- **A construction problem does not have to be "check, then patch".** I can think the other way round: which shape is certain to be right, and how do I build it directly?
- **One trick to remember:** sort a set of vectors by angle, place them end to end, and you get a convex shape.

My idea was still some way from the official solution this time. I hope to get closer next time.

## References

- [Problem: Codeforces 2299N](https://codeforces.com/contest/2299/problem/N)
- [Official SWERC solutions (PDF)](https://swerc.eu/2026/analysis.pdf)
