---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.9 (Compositions of Matrix Transformations)"
paper_slug: "alin-anton-12e-es19"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q76.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 111)"
rubric_files: []
has_diagram: false
---

## Problem

Determine whether the matrix operator $T : R^2 \to R^2$ defined by the equations is invertible; if so, find the standard matrix for the inverse operator, and find $T^{-1}(w_1, w_2)$.

(a)
$$\begin{aligned} w_1 &= x_1 + 2x_2 \\ w_2 &= -x_1 + x_2 \end{aligned}$$

(b)
$$\begin{aligned} w_1 &= 4x_1 - 6x_2 \\ w_2 &= -2x_1 + 3x_2 \end{aligned}$$

## Hint

Compute the determinant of the coefficient matrix. If it is nonzero, invert the matrix.

## Solution

(a) $A = \begin{bmatrix} 1 & 2 \\ -1 & 1 \end{bmatrix}$, $\det A = 3 \neq 0$, so the operator is invertible. Its inverse matrix is
$$A^{-1} = \frac{1}{3}\begin{bmatrix} 1 & -2 \\ 1 & 1 \end{bmatrix},$$
so $T^{-1}(w_1, w_2) = \left(\frac{w_1 - 2w_2}{3},\ \frac{w_1 + w_2}{3}\right)$.

(b) $A = \begin{bmatrix} 4 & -6 \\ -2 & 3 \end{bmatrix}$, $\det A = 12 - 12 = 0$, so the operator is not invertible.
