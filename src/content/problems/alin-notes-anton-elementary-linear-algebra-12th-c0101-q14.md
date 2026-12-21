---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the operator $T$ defined by the formula.

(a) $T(x_1, x_2) = (2x_1 - x_2,\ x_1 + x_2)$
(b) $T(x_1, x_2) = (x_1,\ x_2)$
(c) $T(x_1, x_2, x_3) = (x_1 + 2x_2 + x_3,\ x_1 + 5x_2,\ x_3)$
(d) $T(x_1, x_2, x_3) = (4x_1,\ 7x_2,\ -8x_3)$

## Hint

The $j$th column of the standard matrix is $T(\mathbf{e}_j)$. An operator on $R^n$ has a square $n \times n$ standard matrix.

## Solution

(a) $T(\mathbf{e}_1) = (2,1)^T$, $T(\mathbf{e}_2) = (-1,1)^T$, so
$$\begin{bmatrix} 2 & -1 \\ 1 & 1 \end{bmatrix}$$

(b) $T$ is the identity, so the standard matrix is $I_2 = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.

(c)
$$\begin{bmatrix} 1 & 2 & 1 \\ 1 & 5 & 0 \\ 0 & 0 & 1 \end{bmatrix}$$

(d) $T$ scales each coordinate independently:
$$\begin{bmatrix} 4 & 0 & 0 \\ 0 & 7 & 0 \\ 0 & 0 & -8 \end{bmatrix}$$
