---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q68"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q68.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Let $T_1(x_1, x_2) = (x_1 + x_2,\ x_1 - x_2)$ and $T_2(x_1, x_2) = (3x_1,\ 2x_1 + 4x_2)$.

(a) Find the standard matrices for $T_1$ and $T_2$.
(b) Find the standard matrices for $T_2 \circ T_1$ and $T_1 \circ T_2$.
(c) Use the matrices obtained in part (b) to find formulas for $T_1(T_2(x_1, x_2))$ and $T_2(T_1(x_1, x_2))$.

## Hint

The standard matrix of $T_j$ has columns $T_j(\mathbf{e}_i)$, and composition corresponds to matrix multiplication.

## Solution

(a)
$$[T_1] = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix},\qquad [T_2] = \begin{bmatrix} 3 & 0 \\ 2 & 4 \end{bmatrix}.$$

(b)
$$[T_2 \circ T_1] = [T_2][T_1] = \begin{bmatrix} 3 & 0 \\ 2 & 4 \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix} = \begin{bmatrix} 3 & 3 \\ 6 & -2 \end{bmatrix},$$
$$[T_1 \circ T_2] = [T_1][T_2] = \begin{bmatrix} 1 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 3 & 0 \\ 2 & 4 \end{bmatrix} = \begin{bmatrix} 5 & 4 \\ 1 & -4 \end{bmatrix}.$$

(c) $T_1(T_2(x_1,x_2)) = (5x_1 + 4x_2,\ x_1 - 4x_2)$ and $T_2(T_1(x_1,x_2)) = (3x_1 + 3x_2,\ 6x_1 - 2x_2)$.
