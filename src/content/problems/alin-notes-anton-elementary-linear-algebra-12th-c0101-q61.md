---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q61"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 110)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1–4, determine whether the operators $T_1$ and $T_2$ commute; that is, whether $T_1 \circ T_2 = T_2 \circ T_1$.

$T_1 : R^3 \to R^3$ is the reflection about the $xy$-plane and $T_2 : R^3 \to R^3$ is given by the formula $T(x, y, z) = (2x, 3y, z)$.

## Hint

Write both standard matrices and compare $[T_1][T_2]$ with $[T_2][T_1]$.

## Solution

$[T_1] = \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{bmatrix}$ and $[T_2] = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & 1 \end{bmatrix}$ are both diagonal, and diagonal matrices commute. Indeed
$$[T_1][T_2] = \begin{bmatrix} 2 & 0 & 0 \\ 0 & 3 & 0 \\ 0 & 0 & -1 \end{bmatrix} = [T_2][T_1].$$
So $T_1$ and $T_2$ commute.
