---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0151-q11"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 2.3 (Properties of Determinants; Cramer's Rule)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0151-es23"
question_number: 11
question_label: "11"
language: "en"
topics:
  - "determinants"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0151-q11.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 156 / book p. 142)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 7-14, use determinants to decide whether the given matrix is invertible.

11. $A = \begin{bmatrix} 4 & 2 & 8 \\ -2 & 1 & -4 \\ 3 & 1 & 6 \end{bmatrix}$

## Hint

Expand along the first row and compare the result with zero.

## Solution

Expanding along the first row,

$$\det(A) = 4\begin{vmatrix} 1 & -4 \\ 1 & 6 \end{vmatrix} - 2\begin{vmatrix} -2 & -4 \\ 3 & 6 \end{vmatrix} + 8\begin{vmatrix} -2 & 1 \\ 3 & 1 \end{vmatrix} = 4(10) - 2(0) + 8(-5) = 0.$$

Since $\det(A) = 0$, the matrix is not invertible.
