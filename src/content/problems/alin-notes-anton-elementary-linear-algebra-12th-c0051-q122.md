---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q122"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.5, Exercise Set 1.5"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es15"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q122.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 75)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 21-22, find all values of $c$, if any, for which the given matrix is invertible.

21. $\begin{bmatrix}c&c&c\\1&c&c\\1&1&c\end{bmatrix}$

## Hint

Compute the determinant and factor it.

## Solution

Expanding along the first row,
$$\det=c(c^2-c)-c(c-c)+c(1-c)=c^2(c-1)-c(c-1)=c(c-1)^2.$$
The matrix is invertible exactly when $c\neq0$ and $c\neq1$.
