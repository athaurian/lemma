---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q118"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 118
question_label: "4.7 Exercise T1"
points: null
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q118.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 277 / book p. 263)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let
$$P = \begin{bmatrix} 5 & 8 & 6 & -13 \\ 3 & -1 & 0 & -9 \\ 0 & 1 & -1 & 0 \\ 2 & 4 & 3 & -5 \end{bmatrix}$$
and
$$\mathbf{v}_1 = (2, 4, 3, -5), \quad \mathbf{v}_2 = (0, 1, -1, 0), \quad \mathbf{v}_3 = (3, -1, 0, -9), \quad \mathbf{v}_4 = (5, 8, 6, -13).$$
Find a basis $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3, \mathbf{u}_4\}$ for $\mathbb{R}^4$ for which $P$ is the transition matrix from $B$ to $B' = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3, \mathbf{v}_4\}$.

## Hint

$P = P_{B \to B'}$ has $[\mathbf{u}_i]_{B'}$ as its $i$-th column, so $\mathbf{u}_i$ is the corresponding combination of $\mathbf{v}_1, \ldots, \mathbf{v}_4$.

## Solution

Let $V$ be the matrix with $\mathbf{v}_1, \ldots, \mathbf{v}_4$ as columns and $U$ the matrix with $\mathbf{u}_1, \ldots, \mathbf{u}_4$ as columns. Since the $i$-th column of $P$ is $[\mathbf{u}_i]_{B'}$, we have $\mathbf{u}_i = V \cdot (\text{column } i \text{ of } P)$, that is, $U = VP$.

Since $\det(P) = 1$ and $B'$ is a basis, $U$ is invertible, so its columns form a basis. Computing $U = VP$ gives
$$\mathbf{u}_1 = (20, 39, 24, -51), \quad \mathbf{u}_2 = (39, 62, 49, -101),$$
$$\mathbf{u}_3 = (24, 49, 36, -60), \quad \mathbf{u}_4 = (-51, -101, -60, 130).$$
