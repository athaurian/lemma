---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q119"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 119
question_label: "7.3 Exercise 3"
points: null
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q119.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 3–4, find a formula for the quadratic form that does not use matrices.

3. $[x \ y]\begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}$

## Hint

Multiply the two vectors produced by the matrix product and collect the terms, since $x^{T}Ax = \sum_{i,j} a_{ij}x_ix_j$.

## Solution

$$\begin{bmatrix} x & y \end{bmatrix}\begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix} = \begin{bmatrix} x & y \end{bmatrix}\begin{bmatrix} 2x - 3y \\ -3x + 5y \end{bmatrix} = x(2x - 3y) + y(-3x + 5y).$$
Expanding and collecting gives
$$2x^2 - 6xy + 5y^2.$$
