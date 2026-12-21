---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q123.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, find all values of $c$, if any, for which the given matrix is invertible.

22. $\begin{bmatrix}c&1&0\\1&c&1\\0&1&c\end{bmatrix}$

## Hint

Compute the determinant and factor it.

## Solution

Expanding along the first row,
$$\det=c(c^2-1)-1\cdot c=c^3-2c=c(c^2-2).$$
The matrix is invertible exactly when $c\neq0$ and $c\neq\pm\sqrt2$.
