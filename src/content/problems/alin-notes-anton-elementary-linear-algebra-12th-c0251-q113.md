---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q113"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 113
question_label: "4.7 Exercise 18"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q113.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ be the standard basis for the vector space $\mathbb{R}^3$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2, \mathbf{v}_3\}$ be the basis that results when the linear transformation defined by
$$T(x_1, x_2, x_3) = (x_1 + x_2, 2x_1 - x_2 + 4x_3, x_2 + 3x_3)$$
is applied to each vector in $S$. Find the transition matrix $P_{B \to S}$.

## Hint

$T(\mathbf{e}_i)$ is the $i$-th column of the standard matrix of $T$.

## Solution

$T(\mathbf{e}_1) = (1, 2, 0)$, $T(\mathbf{e}_2) = (1, -1, 1)$, and $T(\mathbf{e}_3) = (0, 4, 3)$, so
$$P_{B \to S} = \begin{bmatrix} 1 & 1 & 0 \\ 2 & -1 & 4 \\ 0 & 1 & 3 \end{bmatrix}.$$
