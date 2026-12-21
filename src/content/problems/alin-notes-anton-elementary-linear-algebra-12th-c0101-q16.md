---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0101-q16"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 1.8 (Introduction to Linear Transformations)"
paper_slug: "alin-anton-12e-es18"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "linear-transformations"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0101-q16.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 102)"
rubric_files: []
has_diagram: false
---

## Problem

Find the standard matrix for the transformation $T : R^4 \to R^2$ defined by
$$\begin{aligned} w_1 &= 2x_1 + 3x_2 - 5x_3 - x_4 \\ w_2 &= x_1 - 5x_2 + 2x_3 - 3x_4 \end{aligned}$$
and then compute $T(1, -1, 2, 4)$ by directly substituting in the equations and then by matrix multiplication.

## Hint

Build the coefficient matrix, then multiply it by $\begin{bmatrix} 1 & -1 & 2 & 4 \end{bmatrix}^T$.

## Solution

The standard matrix is
$$A = \begin{bmatrix} 2 & 3 & -5 & -1 \\ 1 & -5 & 2 & -3 \end{bmatrix}.$$

Directly substituting:
$$T(1,-1,2,4) = (2 - 3 - 10 - 4,\ 1 + 5 + 4 - 12) = (-15, -2).$$

By matrix multiplication:
$$A\begin{bmatrix} 1 \\ -1 \\ 2 \\ 4 \end{bmatrix} = \begin{bmatrix} -15 \\ -2 \end{bmatrix},$$
which agrees.
