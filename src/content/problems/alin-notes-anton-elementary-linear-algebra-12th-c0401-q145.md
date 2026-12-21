---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 145
question_label: "7.3 Exercise 29"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q145.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, find all values of $k$ for which the quadratic form is positive definite.

29. $5x_1^2 + x_2^2 + kx_3^2 + 4x_1x_2 - 2x_1x_3 - 2x_2x_3$

## Hint

By Theorem 7.3.4, the quadratic form is positive definite exactly when every leading principal minor of its symmetric matrix is positive.

## Solution

The symmetric matrix of the form is
$$A = \begin{bmatrix} 5 & 2 & -1 \\ 2 & 1 & -1 \\ -1 & -1 & k \end{bmatrix}.$$
Its leading principal minors are
$$\Delta_1 = 5, \qquad \Delta_2 = 5 - 4 = 1, \qquad \Delta_3 = \det A = k - 2.$$
The first two are positive for every $k$, and $\Delta_3 > 0$ exactly when $k > 2$. Hence the quadratic form is positive definite for
$$k > 2.$$
