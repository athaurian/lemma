---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q71.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1(x_1, x_2, x_3, x_4) = (x_1 + 2x_2 + 3x_3,\ x_2 - x_4)$ and $T_2(x_1, x_2) = (-x_1,\ 0,\ x_1 + x_2,\ 3x_2)$.

(a) Find the standard matrices for $T_1$ and $T_2$.
(b) Find the standard matrices for $T_2 \circ T_1$ and $T_1 \circ T_2$.
(c) Use the matrices obtained in part (b) to find formulas for $T_1(T_2(x_1, x_2))$ and $T_2(T_1(x_1, x_2, x_3, x_4))$.

## Hint

Composition corresponds to matrix multiplication of the standard matrices.

## Solution

(a)
$$[T_1] = \begin{bmatrix} 1 & 2 & 3 & 0 \\ 0 & 1 & 0 & -1 \end{bmatrix},\qquad [T_2] = \begin{bmatrix} -1 & 0 \\ 0 & 0 \\ 1 & 1 \\ 0 & 3 \end{bmatrix}.$$

(b)
$$[T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} -1 & -2 & -3 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 3 & 3 & -1 \\ 0 & 3 & 0 & -3 \end{bmatrix},\qquad [T_1 \circ T_2] = [T_1][T_2] = \begin{bmatrix} 2 & 3 \\ 0 & -3 \end{bmatrix}.$$

(c) $T_1(T_2(x_1,x_2)) = (2x_1 + 3x_2,\ -3x_2)$ and
$$T_2(T_1(x_1,x_2,x_3,x_4)) = (-x_1 - 2x_2 - 3x_3,\ 0,\ x_1 + 3x_2 + 3x_3 - x_4,\ 3x_2 - 3x_4).$$
