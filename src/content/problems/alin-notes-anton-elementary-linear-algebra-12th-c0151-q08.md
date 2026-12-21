---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "determinants"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q08.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

8. $A = \begin{bmatrix} 2 & 0 & 3 \\ 0 & 3 & 2 \\ -2 & 0 & -4 \end{bmatrix}$

## Hint

Expand along the column that contains a zero, and recall that a square matrix is invertible exactly when its determinant is nonzero.

## Solution

The second column has only one nonzero entry, so expanding along it gives

$$\det(A) = 3\begin{vmatrix} 2 & 3 \\ -2 & -4 \end{vmatrix} = 3(-8 + 6) = -6.$$

Since $\det(A) = -6 \neq 0$, the matrix is invertible.
