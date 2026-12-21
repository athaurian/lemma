---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q74"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 17
question_label: "17"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q74.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 17–18, express the equations in matrix form, and then use Theorem 1.5.3(c) to determine whether the operator defined by the equations is invertible.

(a)
$$\begin{aligned} w_1 &= 8x_1 + 4x_2 \\ w_2 &= 2x_1 + x_2 \end{aligned}$$

(b)
$$\begin{aligned} w_1 &= -x_1 + 3x_2 + 2x_3 \\ w_2 &= 2x_1 + 4x_3 \\ w_3 &= x_1 + 3x_2 + 6x_3 \end{aligned}$$

## Hint

The operator is invertible exactly when its coefficient matrix has nonzero determinant.

## Solution

(a) $A = \begin{bmatrix} 8 & 4 \\ 2 & 1 \end{bmatrix}$ and $\det A = 8 - 8 = 0$. Since the determinant is zero, the operator is not invertible.

(b) $A = \begin{bmatrix} -1 & 3 & 2 \\ 2 & 0 & 4 \\ 1 & 3 & 6 \end{bmatrix}$ and
$$\det A = -1(0 \cdot 6 - 4 \cdot 3) - 3(2 \cdot 6 - 4 \cdot 1) + 2(2 \cdot 3 - 0 \cdot 1) = 12 - 24 + 12 = 0.$$
The operator is not invertible.
