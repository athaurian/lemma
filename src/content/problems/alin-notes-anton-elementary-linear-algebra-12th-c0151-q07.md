---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 7
question_label: "7"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q07.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

7. $A = \begin{bmatrix} 2 & 5 & 5 \\ -1 & -1 & 0 \\ 2 & 4 & 3 \end{bmatrix}$

## Hint

A square matrix is invertible exactly when its determinant is nonzero.

## Solution

Expanding along the first row,

$$\det(A) = 2\begin{vmatrix} -1 & 0 \\ 4 & 3 \end{vmatrix} - 5\begin{vmatrix} -1 & 0 \\ 2 & 3 \end{vmatrix} + 5\begin{vmatrix} -1 & -1 \\ 2 & 4 \end{vmatrix} = 2(-3) - 5(-3) + 5(-2) = -6 + 15 - 10 = -1.$$

Since $\det(A) = -1 \neq 0$, the matrix is invertible.
