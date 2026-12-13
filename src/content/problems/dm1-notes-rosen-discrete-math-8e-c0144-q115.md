---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q115"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 64
question_label: "64"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

64. How can the union and intersection of $n$ sets that all are subsets of the universal set $U$ be found using bit strings?

## Hint

Give every subset a bit string over a fixed ordering of $U$, then reduce the strings with bitwise operations.

## Solution

Fix an ordering $U = \{u_1, \ldots, u_m\}$ and represent each set $A_k$ by its bit string $x_k$ of length $m$ (bit $j$ is 1 iff $u_j \in A_k$).

- The union $\bigcup_{k=1}^{n} A_k$ has bit string $\boxed{x_1 \text{ OR } x_2 \text{ OR } \cdots \text{ OR } x_n}$: bit $j$ is 1 iff some set contains $u_j$.
- The intersection $\bigcap_{k=1}^{n} A_k$ has bit string $\boxed{x_1 \text{ AND } x_2 \text{ AND } \cdots \text{ AND } x_n}$: bit $j$ is 1 iff every set contains $u_j$.

Bitwise OR/AND are associative, so the $n$ strings can be combined two at a time in any order.
