---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 13
question_label: "13"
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

Find the standard matrix for the transformation $T$ defined by the formula.

(a) $T(x_1, x_2) = (x_2,\ -x_1,\ x_1 + 3x_2,\ x_1 - x_2)$
(b) $T(x_1, x_2, x_3, x_4) = (7x_1 + 2x_2 - x_3 + x_4,\ x_2 + x_3,\ -x_1)$
(c) $T(x_1, x_2, x_3) = (0, 0, 0, 0, 0)$
(d) $T(x_1, x_2, x_3, x_4) = (x_4,\ x_1,\ x_3,\ x_2,\ x_1 - x_3)$

## Hint

The $j$th column of the standard matrix is $T(\mathbf{e}_j)$, computed by setting $x_j = 1$ and the other variables to $0$.

## Solution

(a) Columns are $T(1,0) = (0,-1,1,1)^T$ and $T(0,1) = (1,0,3,-1)^T$:
$$\begin{bmatrix} 0 & 1 \\ -1 & 0 \\ 1 & 3 \\ 1 & -1 \end{bmatrix}$$

(b) Columns are $T(\mathbf{e}_1) = (7,0,-1)^T$, $T(\mathbf{e}_2) = (2,1,0)^T$, $T(\mathbf{e}_3) = (-1,1,0)^T$, $T(\mathbf{e}_4) = (1,0,0)^T$:
$$\begin{bmatrix} 7 & 2 & -1 & 1 \\ 0 & 1 & 1 & 0 \\ -1 & 0 & 0 & 0 \end{bmatrix}$$

(c) Every input maps to $\mathbf{0}$, so the standard matrix is the $5 \times 3$ zero matrix.

(d) Columns are $(0,1,0,0,1)^T$, $(0,0,0,1,0)^T$, $(0,0,1,0,-1)^T$, $(1,0,0,0,0)^T$:
$$\begin{bmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 1 & 0 & 0 \\ 1 & 0 & -1 & 0 \end{bmatrix}$$
