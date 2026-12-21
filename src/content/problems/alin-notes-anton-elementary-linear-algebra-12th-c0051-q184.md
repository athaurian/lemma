---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q184"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.7, Exercise Set 1.7"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es17"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "matrix-algebra"
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q184.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 89)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 19–22, determine by inspection whether the matrix is invertible.

21. $\begin{bmatrix}1&0&0&0\\2&-5&0&0\\4&-3&4&0\\1&-2&1&3\end{bmatrix}$

## Hint

A triangular matrix is invertible exactly when all of its diagonal entries are nonzero.

## Solution

The matrix is lower triangular, and its diagonal entries are $1$, $-5$, $4$ and $3$. All of them are nonzero, so the determinant is $1\cdot(-5)\cdot4\cdot3=-60\neq0$ and the matrix is invertible.
