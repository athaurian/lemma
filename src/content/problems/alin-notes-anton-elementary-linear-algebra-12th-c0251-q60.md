---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q60"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.5 (Coordinates and Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 60
question_label: "4.5 Exercise 29"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 261 / book p. 247)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Prove that $\mathbb{R}^\infty$ is an infinite-dimensional vector space.

## Hint

Each vector in a finite set has only finitely many nonzero components, so some standard vector $\mathbf{e}_{N+1}$ lies beyond all of them.

## Solution

Suppose, for contradiction, that $\mathbb{R}^\infty$ is finite-dimensional, with a finite spanning set $S = \{\mathbf{v}_1, \ldots, \mathbf{v}_r\}$. Each $\mathbf{v}_i$ has only finitely many nonzero components, so there is an index $N$ such that every $\mathbf{v}_i$ has $0$ in every position beyond $N$. Every linear combination of the $\mathbf{v}_i$ then also has $0$ in position $N + 1$.

But the vector $\mathbf{e}_{N+1} = (0, \ldots, 0, 1, 0, \ldots)$ belongs to $\mathbb{R}^\infty$ and has a $1$ in position $N + 1$, so it cannot be a linear combination of the vectors in $S$. This contradicts the assumption that $S$ spans $\mathbb{R}^\infty$. Hence $\mathbb{R}^\infty$ is infinite-dimensional.
