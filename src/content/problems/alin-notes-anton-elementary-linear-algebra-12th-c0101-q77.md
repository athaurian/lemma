---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q77.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the matrix operator $T : R^3 \to R^3$ defined by the equations is invertible; if so, find the standard matrix for the inverse operator, and find $T^{-1}(w_1, w_2, w_3)$.

(a)
$$\begin{aligned} w_1 &= x_1 - 2x_2 + 2x_3 \\ w_2 &= 2x_1 + x_2 + x_3 \\ w_3 &= x_1 + x_2 \end{aligned}$$

(b)
$$\begin{aligned} w_1 &= x_1 - 3x_2 + 4x_3 \\ w_2 &= -x_1 + x_2 + x_3 \\ w_3 &= -2x_2 + 5x_3 \end{aligned}$$

## Hint

Compute the determinant of the coefficient matrix. If it is nonzero, invert the matrix.

## Solution

(a) $A = \begin{bmatrix} 1 & -2 & 2 \\ 2 & 1 & 1 \\ 1 & 1 & 0 \end{bmatrix}$ and
$$\det A = 1(0 - 1) - (-2)(0 - 1) + 2(2 - 1) = -1 - 2 + 2 = -1 \neq 0,$$
so $T$ is invertible. Computing the inverse,
$$A^{-1} = \begin{bmatrix} 1 & -2 & 4 \\ -1 & 2 & -3 \\ -1 & 3 & -5 \end{bmatrix},$$
so
$$T^{-1}(w_1, w_2, w_3) = (w_1 - 2w_2 + 4w_3,\ -w_1 + 2w_2 - 3w_3,\ -w_1 + 3w_2 - 5w_3).$$

(b) $A = \begin{bmatrix} 1 & -3 & 4 \\ -1 & 1 & 1 \\ 0 & -2 & 5 \end{bmatrix}$ and
$$\det A = 1(5 + 2) - (-3)(-5 - 0) + 4(2 - 0) = 7 - 15 + 8 = 0,$$
so $T$ is not invertible.
