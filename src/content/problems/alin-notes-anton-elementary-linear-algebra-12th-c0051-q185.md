---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q185"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q185.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–22, determine by inspection whether the matrix is invertible.

22. $\begin{bmatrix}2&0&0&0\\-3&-1&0&0\\-4&-6&0&0\\0&3&8&-5\end{bmatrix}$

## Hint

A triangular matrix is invertible exactly when all of its diagonal entries are nonzero.

## Solution

The matrix is lower triangular, and its diagonal entries are $2$, $-1$, $0$ and $-5$. The zero on the diagonal makes the determinant zero, so the matrix is not invertible.
