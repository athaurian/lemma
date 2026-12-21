---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0401-q161"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 7.4 (Optimization Using Quadratic Forms)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0401"
question_number: 161
question_label: "7.4 Exercise 5"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0401-q161.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 449 / book p. 435)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Exercises 5–6, find the maximum and minimum values of the given quadratic form subject to the constraint $x^2 + y^2 + z^2 = 1$ and determine the values of $x$, $y$, and $z$ at which the maximum and minimum occur.

$$9x^2 + 4y^2 + 3z^2$$

## Hint

The matrix is diagonal, so its eigenvalues are its diagonal entries.

## Solution

The matrix is
$$A = \begin{bmatrix} 9 & 0 & 0 \\ 0 & 4 & 0 \\ 0 & 0 & 3 \end{bmatrix},$$
with eigenvalues $9$, $4$, and $3$. On the unit sphere the extreme values are the largest and smallest eigenvalues, so the maximum is $9$ at $(x, y, z) = (\pm 1, 0, 0)$ and the minimum is $3$ at $(x, y, z) = (0, 0, \pm 1)$.
