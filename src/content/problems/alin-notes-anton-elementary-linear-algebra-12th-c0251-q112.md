---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0251-q112"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 4.7 (Change of Basis)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0251"
question_number: 112
question_label: "4.7 Exercise 17"
points: null
language: "en"
topics:
  - "vector-spaces"
  - "linear-transformations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0251-q112.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 276 / book p. 262)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S = \{\mathbf{e}_1, \mathbf{e}_2\}$ be the standard basis for $\mathbb{R}^2$, and let $B = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the basis that results when the linear transformation defined by
$$T(x_1, x_2) = (2x_1 + 3x_2, 5x_1 - x_2)$$
is applied to each vector in $S$. Find the transition matrix $P_{B \to S}$.

## Hint

$T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$ are the columns of the standard matrix of $T$.

## Solution

$T(\mathbf{e}_1) = (2, 5)$ and $T(\mathbf{e}_2) = (3, -1)$, so $B = \{(2, 5), (3, -1)\}$. The transition matrix from $B$ to the standard basis has these vectors as columns:
$$P_{B \to S} = \begin{bmatrix} 2 & 3 \\ 5 & -1 \end{bmatrix}.$$
