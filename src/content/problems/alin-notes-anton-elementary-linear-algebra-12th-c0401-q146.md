---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q146"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.3 (Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 146
question_label: "7.3 Exercise 30"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q146.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 441 / book p. 427)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 29–30, find all values of $k$ for which the quadratic form is positive definite.

30. $3x_1^2 + x_2^2 + 2x_3^2 - 2x_1x_3 + 2kx_2x_3$

## Hint

By Theorem 7.3.4, the quadratic form is positive definite exactly when every leading principal minor of its symmetric matrix is positive.

## Solution

The symmetric matrix of the form is
$$A = \begin{bmatrix} 3 & 0 & -1 \\ 0 & 1 & k \\ -1 & k & 2 \end{bmatrix}.$$
Its leading principal minors are
$$\Delta_1 = 3, \qquad \Delta_2 = 3, \qquad \Delta_3 = \det A = 5 - 3k^2.$$
The first two are positive for every $k$, and $\Delta_3 > 0$ exactly when $k^2 < 5/3$, that is when
$$-\sqrt{\frac{5}{3}} < k < \sqrt{\frac{5}{3}}, \qquad \text{or equivalently} \qquad -\frac{\sqrt{15}}{3} < k < \frac{\sqrt{15}}{3}.$$
