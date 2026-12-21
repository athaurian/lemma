---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q183"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 20
question_label: "20"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q183.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–22, determine by inspection whether the matrix is invertible.

20. $\begin{bmatrix}-1&2&4\\0&3&0\\0&0&5\end{bmatrix}$

## Hint

A triangular matrix is invertible exactly when all of its diagonal entries are nonzero.

## Solution

The matrix is upper triangular, and its diagonal entries are $-1$, $3$ and $5$. All of them are nonzero, so the determinant is $(-1)(3)(5)=-15\neq0$ and the matrix is invertible.
