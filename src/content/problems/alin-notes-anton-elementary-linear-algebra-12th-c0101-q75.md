---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q75.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, express the equations in matrix form, and then use Theorem 1.5.3(c) to determine whether the operator defined by the equations is invertible.

(a)
$$\begin{aligned} w_1 &= 2x_1 - 3x_2 \\ w_2 &= 5x_1 + x_2 \end{aligned}$$

(b)
$$\begin{aligned} w_1 &= x_1 + 2x_2 + 3x_3 \\ w_2 &= 2x_1 + 5x_2 + 3x_3 \\ w_3 &= x_1 + 8x_3 \end{aligned}$$

## Hint

The operator is invertible exactly when its coefficient matrix has nonzero determinant.

## Solution

(a) $A = \begin{bmatrix} 2 & -3 \\ 5 & 1 \end{bmatrix}$ and $\det A = 2 + 15 = 17 \neq 0$. The operator is invertible.

(b) $A = \begin{bmatrix} 1 & 2 & 3 \\ 2 & 5 & 3 \\ 1 & 0 & 8 \end{bmatrix}$ and
$$\det A = 1(5 \cdot 8 - 3 \cdot 0) - 2(2 \cdot 8 - 3 \cdot 1) + 3(2 \cdot 0 - 5 \cdot 1) = 40 - 26 - 15 = -1 \neq 0.$$
The operator is invertible.
