---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q120"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 120
question_label: "7.3 Exercise 4"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q120.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find a formula for the quadratic form that does not use matrices.

4. $[x_1 \ x_2 \ x_3]\begin{bmatrix} -2 & 7/2 & 1 \\ 7/2 & 0 & 6 \\ 1 & 6 & 3 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix}$

## Hint

Compute the product of the matrix with the column vector first, then dot the result with the row vector and collect the quadratic terms.

## Solution

The matrix product is
$$\begin{bmatrix} -2 & 7/2 & 1 \\ 7/2 & 0 & 6 \\ 1 & 6 & 3 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \\ x_3 \end{bmatrix} = \begin{bmatrix} -2x_1 + \frac{7}{2}x_2 + x_3 \\ \frac{7}{2}x_1 + 6x_3 \\ x_1 + 6x_2 + 3x_3 \end{bmatrix}.$$
Dotting with $[x_1 \ x_2 \ x_3]$ and collecting terms gives
$$-2x_1^2 + 7x_1x_2 + 2x_1x_3 + 12x_2x_3 + 3x_3^2,$$
where the $x_2^2$ term is zero because $a_{22} = 0$.
